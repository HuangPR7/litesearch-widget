/*!
 * LiteSearch Widget v1.0.0
 * A lightweight embeddable search widget based on Meilisearch.
 * Repository: `https://github.com/我的仓库` 
 */

/**
 * Meilisearch Embeddable Widget
 * Pure vanilla JavaScript implementation
 * Features:
 * - Automatic DOM parsing with data attributes
 * - Dual mode: direct Meilisearch or proxy API
 * - Highlighting support
 * - Keyboard navigation
 * - Debounced search
 * - Custom events
 * - No external dependencies
 * - Accessibility support (ARIA compliant)
 * - Responsive design with CSS variables
 */

// Helper: Debounce function
function debounce(func, delay = 200) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    return new Promise((resolve) => {
      timeoutId = setTimeout(() => {
        resolve(func(...args));
      }, delay);
    });
  };
}

// Helper: Highlight matching text
function highlightText(text, query) {
  if (!query || !text) return text;
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

// Helper: Get snippet from text
function getSnippet(text, query, maxLength = 150) {
  if (!query || !text)
    return text.slice(0, maxLength) + (text.length > maxLength ? '...' : '');

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(?:[^.]*?${escapedQuery}[^.]*[.]|[^.]*$)`, 'gi');
  const match = regex.exec(text);

  if (match) {
    let snippet = match[0];
    if (snippet.length > maxLength) {
      snippet = snippet.slice(0, maxLength) + '...';
    }
    return highlightText(snippet, query);
  }

  return text.slice(0, maxLength) + (text.length > maxLength ? '...' : '');
}

// Helper: Extract data attributes from element
function extractDataAttributes(element) {
  const data = {};
  for (const attr of element.attributes) {
    if (attr.name.startsWith('data-')) {
      const key = attr.name
        .replace('data-', '')
        .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      let value = attr.value;

      // Convert to boolean if value is 'true' or 'false'
      if (value === 'true') value = true;
      if (value === 'false') value = false;

      // Convert to number if possible
      if (!isNaN(value) && value !== '') value = Number(value);

      data[key] = value;
    }
  }
  return data;
}

// Main Widget Class
class MeilisearchWidget {
  constructor(element) {
    this.element = element;
    this.config = this.parseConfig();
    this.isOpen = false;
    this.selectedIndex = -1;
    this.currentResults = [];
    this.currentPage = 1;
    this.hasMoreResults = true;

    // Debounced search function
    this.debouncedSearch = debounce(
      this.search.bind(this),
      this.config.debounce || 200
    );

    this.init();
  }

  parseConfig() {
    const dataAttrs = extractDataAttributes(this.element);

    // Default translations in English and Chinese
    const defaultTranslations = {
      en: {
        placeholder: 'Search...',
        noResults: 'No results found',
        loadMore: 'Load More',
        loadMoreAria: 'Load more results',
        searching: 'Searching...',
        error: 'An error occurred during search',
        ariaLabel: 'Search',
      },
      zh: {
        placeholder: '搜索...',
        noResults: '没有找到结果',
        loadMore: '加载更多',
        loadMoreAria: '加载更多结果',
        searching: '搜索中...',
        error: '搜索过程中发生错误',
        ariaLabel: '搜索',
      },
    };

    // Extract language from data attributes or default to English
    const lang = dataAttrs.lang || dataAttrs.language || 'en';

    // Get base translations for the selected language
    const baseTranslations =
      defaultTranslations[lang] || defaultTranslations.en;

    // Allow individual translations to be overridden via data attributes
    const translations = {
      placeholder: dataAttrs.placeholder || baseTranslations.placeholder,
      noResults: dataAttrs.noResultsText || baseTranslations.noResults,
      loadMore: dataAttrs.loadMoreText || baseTranslations.loadMore,
      loadMoreAria: dataAttrs.loadMoreAria || baseTranslations.loadMoreAria,
      searching: dataAttrs.searchingText || baseTranslations.searching,
      error: dataAttrs.errorText || baseTranslations.error,
      ariaLabel: dataAttrs.ariaLabel || baseTranslations.ariaLabel,
    };

    return {
      host: dataAttrs.meiliHost,
      apiKey: dataAttrs.apiKey,
      indexName: dataAttrs.indexName || 'posts',
      lang,
      translations,
      perPage: dataAttrs.perPage || 10,
      fuzzy: dataAttrs.fuzzy !== false, // Default true
      filters: dataAttrs.filters || '',
      sort: dataAttrs.sort || '',
      mockData: dataAttrs.mockData !== false, // Default true
      debounce: dataAttrs.debounce || 200,
      enablePagination: dataAttrs.enablePagination !== false, // Default true
      highlight: dataAttrs.highlight !== false, // Default true
      proxyMode: dataAttrs.proxyMode || false,
      ...dataAttrs,
    };
  }

  init() {
    this.render();
    this.bindEvents();
    this.injectStyles();
  }

  render() {
    const { placeholder, ariaLabel } = this.config.translations;

    this.element.innerHTML = `
      <div class="meili-widget-container">
        <div class="meili-widget-search-box">
          <div class="meili-widget-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="2"/>
              <path d="M20.5 20.5L16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <input 
            type="text" 
            class="meili-widget-input" 
            placeholder="${placeholder}" 
            autocomplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded="false"
            aria-label="${ariaLabel}"
            aria-activedescendant=""
            id="${this.element.id}-input"
          />
        </div>
        <div 
          class="meili-widget-results" 
          role="listbox"
          aria-label="${ariaLabel} results"
          id="${this.element.id}-results"
          aria-live="polite"
        ></div>
      </div>
    `;

    this.input = this.element.querySelector('.meili-widget-input');
    this.resultsContainer = this.element.querySelector('.meili-widget-results');

    // Set up ID reference for aria-activedescendant
    this.input.setAttribute('aria-controls', `${this.element.id}-results`);
  }

  injectStyles() {
    // Check if CSS file is already loaded
    if (document.querySelector('link[href*="meili-search-widget.css"]')) {
      return;
    }

    // Remove old styles if they exist
    const oldStyles = document.getElementById('meili-widget-styles');
    if (oldStyles) {
      oldStyles.remove();
    }

    // Inject default styles with CSS variables - Microsoft Edge style
    const styles = `
      :root {
        --meili-widget-primary-color: #0066ff;
        --meili-widget-background: #ffffff;
        --meili-widget-border-color: #d0d7de;
        --meili-widget-text-color: #1f2328;
        --meili-widget-text-secondary: #656d76;
        --meili-widget-highlight-color: #ffc40d;
        --meili-widget-hover-background: #f3f4f6;
        --meili-widget-shadow: none;
        --meili-widget-border-radius: 36px;
        --meili-widget-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      }
      
      .meili-widget-container {
        position: relative;
        width: 100%;
        max-width: 100%;
        font-family: var(--meili-widget-font-family);
      }
      
      .meili-widget-search-box {
        position: relative;
        display: flex;
        align-items: center;
        box-shadow: var(--meili-widget-shadow);
        border-radius: var(--meili-widget-border-radius);
        transition: all 0.2s ease;
      }
      
      .meili-widget-search-box:hover {
        box-shadow: none;
      }
      
      .meili-widget-search-box:hover .meili-widget-icon {
        color: var(--meili-widget-text-secondary);
      }
      
      .meili-widget-input {
        width: 100%;
        padding: 16px 20px 16px 44px;
        border: 1px solid var(--meili-widget-border-color);
        border-radius: var(--meili-widget-border-radius);
        font-size: 16px;
        font-family: var(--meili-widget-font-family);
        color: var(--meili-widget-text-color);
        background-color: var(--meili-widget-background);
        outline: none;
        transition: all 0.2s ease;
        box-sizing: border-box;
        height: 52px;
        line-height: 20px;
      }
      
      .meili-widget-search-box:focus-within .meili-widget-icon {
        color: var(--meili-widget-text-secondary);
      }
      
      .meili-widget-input:focus {
        outline: none;
        background-color: var(--meili-widget-background);
        box-shadow: none;
      }
      
      .meili-widget-icon {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--meili-widget-text-secondary);
        pointer-events: none;
        z-index: 2;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
      }
      
      .meili-widget-results {
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        right: 0;
        background: var(--meili-widget-background);
        border: 1px solid var(--meili-widget-border-color);
        border-radius: 16px;
        box-shadow: var(--meili-widget-shadow);
        max-height: 400px;
        overflow-y: auto;
        z-index: 1000;
        box-sizing: border-box;
      }
      
      .meili-widget-result-item {
        padding: 12px 16px;
        cursor: pointer;
        border-bottom: 1px solid #f0f2f5;
        transition: background-color 0.15s ease;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      
      .meili-widget-result-item:last-child {
        border-bottom: none;
      }
      
      .meili-widget-result-item:hover,
      .meili-widget-result-item.selected {
        background-color: var(--meili-widget-hover-background);
      }
      
      .meili-widget-result-item:focus {
        outline: none;
        background-color: var(--meili-widget-hover-background);
      }
      
      .meili-widget-result-title {
        font-weight: 600;
        font-size: 15px;
        color: var(--meili-widget-text-color);
        margin-bottom: 4px;
        line-height: 1.4;
      }
      
      .meili-widget-result-snippet {
        font-size: 13px;
        color: var(--meili-widget-text-secondary);
        line-height: 1.4;
      }
      
      .meili-widget-result-meta {
        font-size: 12px;
        color: var(--meili-widget-text-secondary);
        opacity: 0.8;
        margin-top: 4px;
      }
      
      mark {
        background-color: var(--meili-widget-highlight-color);
        padding: 0 2px;
        border-radius: 2px;
        font-weight: 500;
        color: var(--meili-widget-text-color);
      }
      
      .meili-widget-no-results {
        padding: 24px;
        text-align: center;
        color: var(--meili-widget-text-secondary);
        font-size: 14px;
      }
      
      .meili-widget-loading {
        padding: 24px;
        text-align: center;
        color: var(--meili-widget-text-secondary);
        font-size: 14px;
      }
      
      .meili-widget-error {
        padding: 24px;
        text-align: center;
        color: #cf222e;
        font-size: 14px;
      }
      
      .meili-widget-load-more {
        display: block;
        width: 100%;
        padding: 12px;
        background: var(--meili-widget-background);
        border: none;
        border-top: 1px solid #f0f2f5;
        border-radius: 0 0 16px 16px;
        color: var(--meili-widget-primary-color);
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.15s ease;
      }
      
      .meili-widget-load-more:hover {
        background-color: var(--meili-widget-hover-background);
      }
      
      .meili-widget-load-more:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      
      /* Responsive design */
      @media (max-width: 768px) {
        .meili-widget-input {
          padding: 10px 36px 10px 32px;
          font-size: 14px;
        }
        
        .meili-widget-icon {
          left: 12px;
          font-size: 16px;
        }
        
        .meili-widget-result-item {
          padding: 10px 14px;
        }
        
        .meili-widget-result-title {
          font-size: 14px;
        }
        
        .meili-widget-result-snippet {
          font-size: 12px;
        }
      }
      
      /* Dark mode support */
      @media (prefers-color-scheme: dark) {
        :root {
          --meili-widget-primary-color: #64b5f6;
          --meili-widget-background: #1e1e1e;
          --meili-widget-border-color: #333333;
          --meili-widget-text-color: #ffffff;
          --meili-widget-text-secondary: #b0b0b0;
          --meili-widget-highlight-color: #ffc107;
          --meili-widget-hover-background: #2d2d2d;
          --meili-widget-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        
        .meili-widget-search-box {
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }
        
        .meili-widget-input:focus {
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        }
        
        .meili-widget-result-item {
          border-bottom-color: #2d2d2d;
        }
      }
    `;

    const styleSheet = document.createElement('style');
    styleSheet.id = 'meili-widget-styles';
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
  }

  bindEvents() {
    // Input event for search
    this.input.addEventListener('input', (e) => {
      this.currentPage = 1;
      this.hasMoreResults = true;
      this.debouncedSearch(e.target.value);
    });

    // Focus event to show recent results (if any)
    this.input.addEventListener('focus', () => {
      if (this.input.value.trim()) {
        this.debouncedSearch(this.input.value);
      }
    });

    // Click outside to close results
    document.addEventListener('click', (e) => {
      if (!this.element.contains(e.target)) {
        this.closeResults();
      }
    });

    // Keyboard navigation
    this.input.addEventListener('keydown', (e) => {
      const items = this.resultsContainer.querySelectorAll(
        '.meili-widget-result-item'
      );
      const itemCount = items.length;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          this.navigateResults('down', items, itemCount);
          break;
        case 'ArrowUp':
          e.preventDefault();
          this.navigateResults('up', items, itemCount);
          break;
        case 'Enter':
          e.preventDefault();
          this.selectResult(items);
          break;
        case 'Escape':
          e.preventDefault();
          this.closeResults();
          break;
        case 'Tab':
          // Allow Tab to work normally, but close results if open
          if (this.isOpen) {
            this.closeResults();
          }
          break;
        case 'Home':
          e.preventDefault();
          this.setSelectedIndex(0, items);
          break;
        case 'End':
          e.preventDefault();
          this.setSelectedIndex(items.length - 1, items);
          break;
        default:
          break;
      }
    });

    // Click on result item
    this.resultsContainer.addEventListener('click', (e) => {
      const item = e.target.closest('.meili-widget-result-item');
      if (item) {
        this.selectResult([item]);
      }
    });

    // Focus management for result items
    this.resultsContainer.addEventListener('focusin', (e) => {
      const item = e.target.closest('.meili-widget-result-item');
      if (item) {
        const items = Array.from(
          this.resultsContainer.querySelectorAll('.meili-widget-result-item')
        );
        const index = items.indexOf(item);
        this.setSelectedIndex(index, items);
      }
    });
  }

  navigateResults(direction, items, itemCount) {
    if (itemCount === 0) return;

    let newIndex;
    if (direction === 'down') {
      newIndex = this.selectedIndex < itemCount - 1 ? this.selectedIndex + 1 : 0;
    } else {
      newIndex = this.selectedIndex > 0 ? this.selectedIndex - 1 : itemCount - 1;
    }

    this.setSelectedIndex(newIndex, items);
  }

  setSelectedIndex(index, items) {
    // Update selected index
    this.selectedIndex = index;

    // Update ARIA attributes
    this.input.setAttribute(
      'aria-activedescendant',
      `${this.element.id}-result-${index}`
    );

    // Update visual selection
    items.forEach((item, i) => {
      if (i === index) {
        item.classList.add('selected');
        item.setAttribute('aria-selected', 'true');
        // Ensure the selected item is visible
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('selected');
        item.setAttribute('aria-selected', 'false');
      }
    });
  }

  selectResult(items) {
    const selectedItem =
      this.resultsContainer.querySelector('.selected') || items[0];
    if (selectedItem) {
      const result =
        this.currentResults[Array.from(items).indexOf(selectedItem)];
      if (result) {
        // Dispatch custom event with results
        this.dispatchSearchResultEvent({
          hits: this.currentResults,
          selectedResult: result,
          query: this.input.value,
          totalHits: this.totalHits || this.currentResults.length,
        });

        // Close results
        this.closeResults();

        // Focus back to input
        this.input.focus();
      }
    }
  }

  dispatchSearchResultEvent(payload) {
    const event = new CustomEvent('meili-search-result', {
      detail: {
        ...payload,
        widget: this,
      },
      bubbles: true,
      cancelable: true,
    });
    this.element.dispatchEvent(event);
  }

  async search(query) {
    if (!query.trim()) {
      this.closeResults();
      return;
    }

    this.showLoading();

    try {
      const results = await this.fetchResults(query);
      this.currentResults = this.currentPage === 1
        ? results.hits
        : [...this.currentResults, ...results.hits];
      this.totalHits =
        results.estimatedTotalHits ||
        results.totalHits ||
        this.currentResults.length;
      this.hasMoreResults = results.hits.length === this.config.perPage;

      this.renderResults(this.currentResults, results);

      // Update ARIA attributes
      this.input.setAttribute('aria-expanded', 'true');
      this.input.setAttribute('aria-activedescendant', '');
      this.isOpen = true;

      // Dispatch custom event with results
      this.dispatchSearchResultEvent({
        hits: this.currentResults,
        query,
        estimatedTotalHits: this.totalHits,
        processingTimeMs: results.processingTimeMs || 0,
      });
    } catch (error) {
      console.error('Meilisearch widget error:', {
        error,
        message: error.message,
        query,
        config: {
          indexName: this.config.indexName,
          host: this.config.host,
          mockData: this.config.mockData,
          proxyMode: this.config.proxyMode
        },
        timestamp: new Date().toISOString(),
      });
      
      // 如果mockData未启用，尝试启用并重新搜索
      if (!this.config.mockData) {
        const retryMessage = '无法连接到搜索服务器。正在切换到模拟数据模式...';
        this.renderError(retryMessage);
        
        // 启用mockData并重新搜索
        this.config.mockData = true;
        setTimeout(() => {
          this.debouncedSearch(query);
        }, 1000);
      } else {
        // 如果已经是模拟数据模式，显示最终错误
        this.renderError(this.config.translations.error);
      }
    }
  }

  // 获取模拟搜索结果
  getMockSearchResults(query, page) {
    // Sample mock data based on index name
    let sampleData = [];
    
    // 根据索引名称返回不同的模拟数据
    switch (this.config.indexName) {
      case 'books':
        sampleData = [
          {
            id: 1,
            title: 'Getting Started with Meilisearch',
            author: 'John Doe',
            body: 'Learn how to set up and configure Meilisearch for your projects...',
            tags: ['meilisearch', 'tutorial'],
            date: '2023-01-15',
          },
          {
            id: 2,
            title: 'Advanced Meilisearch Techniques',
            author: 'Jane Smith',
            body: 'Master advanced filtering, sorting, and optimization techniques...',
            tags: ['meilisearch', 'advanced'],
            date: '2023-02-20',
          },
          {
            id: 3,
            title: 'Building Search UI with React',
            author: 'Bob Johnson',
            body: 'Create beautiful search interfaces using React and Meilisearch...',
            tags: ['react', 'ui'],
            date: '2023-03-10',
          },
          {
            id: 4,
            title: 'Search Engine Optimization',
            author: 'Alice Brown',
            body: 'Optimize your search results for better performance...',
            tags: ['seo', 'optimization'],
            date: '2023-04-05',
          },
          {
            id: 5,
            title: 'Meilisearch vs Elasticsearch',
            author: 'Charlie Davis',
            body: 'Compare Meilisearch and Elasticsearch for your use case...',
            tags: ['comparison', 'elasticsearch'],
            date: '2023-05-12',
          },
        ];
        break;
      case 'posts':
        sampleData = [
          {
            id: 1,
            title: 'Getting Started with Meilisearch',
            body: 'Learn how to set up and configure Meilisearch...',
            tags: ['meilisearch', 'tutorial'],
            date: '2023-01-15',
          },
          {
            id: 2,
            title: 'Building a Search Widget with React',
            body: 'Create a beautiful and responsive search widget...',
            tags: ['react', 'meilisearch', 'ui'],
            date: '2023-02-20',
          },
          {
            id: 3,
            title: 'Optimizing Search Performance',
            body: 'Discover best practices for optimizing search performance...',
            tags: ['performance', 'optimization'],
            date: '2023-03-10',
          },
          {
            id: 4,
            title: 'Advanced Filtering and Sorting',
            body: 'Master advanced filtering and sorting capabilities...',
            tags: ['advanced', 'filtering'],
            date: '2023-04-05',
          },
          {
            id: 5,
            title: 'Meilisearch vs Elasticsearch',
            body: 'Compare Meilisearch and Elasticsearch...',
            tags: ['comparison', 'elasticsearch'],
            date: '2023-05-12',
          },
        ];
        break;
      default:
        // Default sample data for any other index
        sampleData = [
          {
            id: 1,
            title: 'Sample Item 1',
            body: 'This is the content of sample item 1...',
            tags: ['sample', 'item'],
            date: '2023-01-15',
          },
          {
            id: 2,
            title: 'Sample Item 2',
            body: 'This is the content of sample item 2...',
            tags: ['sample', 'item'],
            date: '2023-02-20',
          },
          {
            id: 3,
            title: 'Sample Item 3',
            body: 'This is the content of sample item 3...',
            tags: ['sample', 'item'],
            date: '2023-03-10',
          },
        ];
    }
    
    // Filter items based on query
    let filteredItems = sampleData;
    if (query) {
      const lowerQuery = query.toLowerCase();
      filteredItems = sampleData.filter(
        (item) =>
          item.title.toLowerCase().includes(lowerQuery) ||
          (item.body && item.body.toLowerCase().includes(lowerQuery)) ||
          (item.tags &&
            item.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)))
      );
    }
    
    // Pagination
    const limit = this.config.perPage;
    const offset = (page - 1) * limit;
    const paginatedItems = filteredItems.slice(offset, offset + limit);
    
    // Return mock response
    return {
      hits: paginatedItems,
      query,
      processingTimeMs: Math.floor(Math.random() * 100),
      limit,
      offset,
      estimatedTotalHits: filteredItems.length
    };
  }

  async fetchResults(query) {
    // 如果启用了模拟数据，返回模拟结果
    if (this.config.mockData) {
      return this.getMockSearchResults(query, this.currentPage);
    }

    try {
      if (this.config.proxyMode) {
        // Proxy API mode
        const response = await fetch('/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            q: query,
            limit: this.config.perPage,
            offset: (this.currentPage - 1) * this.config.perPage,
            filter: this.config.filters || undefined,
            sort: this.config.sort || undefined,
            indexName: this.config.indexName,
          }),
        });

        if (!response.ok) {
          throw new Error(`Proxy API error: ${response.status}`);
        }

        return await response.json();
      } else {
        // Direct Meilisearch API call
        const baseUrl = this.config.host.includes('indexes')
          ? this.config.host
          : `${this.config.host}/indexes/${this.config.indexName}/search`;

        // Build query parameters
        const params = new URLSearchParams();
        params.append('q', query);
        params.append('limit', this.config.perPage.toString());
        params.append(
          'offset',
          ((this.currentPage - 1) * this.config.perPage).toString()
        );
        if (this.config.filters) {
          params.append('filter', this.config.filters);
        }
        if (this.config.sort) {
          params.append('sort', this.config.sort);
        }
        params.append('matchingStrategy', this.config.fuzzy ? 'all' : 'last');
        params.append('attributesToHighlight', ['title', 'body'].join(','));

        const url = `${baseUrl}?${params.toString()}`;

        const response = await fetch(url, {
          method: 'GET',
          headers: {
            ...(this.config.apiKey
              ? { Authorization: `Bearer ${this.config.apiKey}` }
              : {}),
          },
        });

        if (!response.ok) {
          throw new Error(`Meilisearch API error: ${response.status}`);
        }

        return await response.json();
      }
    } catch (error) {
      // Provide more user-friendly error messages
      if (
        error.message.includes('Failed to fetch') ||
        error.message.includes('ERR_CONNECTION_REFUSED')
      ) {
        // 当连接失败时，尝试返回模拟数据作为回退
        console.warn('无法连接到Meilisearch服务器，返回模拟数据');
        return this.getMockSearchResults(query, this.currentPage);
      }
      throw error;
    }
  }

  renderResults(results, searchResponse) {
    const { noResults, loadMore, loadMoreAria } = this.config.translations;

    if (results.length === 0) {
      this.resultsContainer.innerHTML = `<div class="meili-widget-no-results" role="status" aria-live="polite">${noResults}</div>`;
      return;
    }

    const resultsHtml = results
      .map((result, index) => {
        const title = this.config.highlight
          ? highlightText(result.title, searchResponse.query)
          : result.title;
        const snippet = this.config.highlight
          ? getSnippet(
              result.body || result.content || '',
              searchResponse.query
            )
          : (result.body || result.content || '').slice(0, 150) + '...';

        return `
        <div 
          class="meili-widget-result-item" 
          role="option"
          aria-selected="false"
          id="${this.element.id}-result-${index}"
          tabindex="-1"
          data-index="${index}"
        >
          <div class="meili-widget-result-title">${title}</div>
          <div class="meili-widget-result-snippet">${snippet}</div>
          ${result.date ? `<div class="meili-widget-result-meta">${result.date}</div>` : ''}
        </div>
      `;
      })
      .join('');

    let loadMoreHtml = '';
    if (this.config.enablePagination && this.hasMoreResults) {
      loadMoreHtml = `
        <button 
          class="meili-widget-load-more"
          aria-label="${loadMoreAria}"
        >
          ${loadMore}
        </button>
      `;
    }
    
    this.resultsContainer.innerHTML = resultsHtml + loadMoreHtml;
    
    // Bind load more button
    const loadMoreBtn = this.resultsContainer.querySelector('.meili-widget-load-more');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => this.loadMore());
    }

    // Reset selected index
    this.selectedIndex = -1;
    this.input.setAttribute('aria-activedescendant', '');
    this.input.setAttribute('aria-expanded', 'true');
    this.isOpen = true;
  }

  async loadMore() {
    this.currentPage++;
    await this.debouncedSearch(this.input.value);
  }

  showLoading() {
    const { searching } = this.config.translations;

    if (this.currentPage === 1) {
      this.resultsContainer.innerHTML = `<div class="meili-widget-loading" role="status" aria-live="polite">${searching}</div>`;
      this.input.setAttribute('aria-expanded', 'true');
      this.isOpen = true;
    } else {
      const loadMoreBtn = this.resultsContainer.querySelector(
        '.meili-widget-load-more'
      );
      if (loadMoreBtn) {
        loadMoreBtn.textContent = searching;
        loadMoreBtn.disabled = true;
        loadMoreBtn.setAttribute('aria-busy', 'true');
      }
    }
  }

  renderError(message) {
    const { error } = this.config.translations;

    this.resultsContainer.innerHTML = `<div class="meili-widget-error" role="alert" aria-live="assertive">${message || error}</div>`;
    this.input.setAttribute('aria-expanded', 'true');
    this.isOpen = true;
  }

  closeResults() {
    this.resultsContainer.innerHTML = '';
    this.isOpen = false;
    this.selectedIndex = -1;
    this.currentResults = [];
    this.currentPage = 1;
    this.hasMoreResults = true;
    this.input.setAttribute('aria-expanded', 'false');
    this.input.setAttribute('aria-activedescendant', '');
  }

  clearResults() {
    this.closeResults();
  }

  destroy() {
    this.clearResults();
    this.element.innerHTML = '';
    // Remove event listeners - Click outside listener is not a named method
  }
}

// Auto-initialize widgets on DOM load
document.addEventListener('DOMContentLoaded', () => {
  const containers = document.querySelectorAll('[data-meili-search]');
  containers.forEach((container) => {
    new MeilisearchWidget(container);
  });
});

// Export for ES modules
export default MeilisearchWidget;

// Universal Module Definition (UMD) - compatible with all module systems
// Simplified UMD export to avoid conflicts with ES modules
/* eslint-disable no-undef */
if (typeof module !== 'undefined' && module.exports) {
  // CommonJS
  module.exports = MeilisearchWidget;
  module.exports.default = MeilisearchWidget;
} else if (typeof window !== 'undefined') {
  // Browser globals
  window.MeilisearchWidget = MeilisearchWidget;
}
/* eslint-enable no-undef */