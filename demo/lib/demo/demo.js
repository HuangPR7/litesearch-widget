// Demo 页面 JavaScript

// Mock 数据 - 直接内嵌在代码中，无需外部请求
const mockData = [
  {
    "id": 1,
    "title": "Pricing Page",
    "snippet": "Check our competitive pricing plans for businesses of all sizes.",
    "date": "2025-01-15"
  },
  {
    "id": 2,
    "title": "Dashboard Features",
    "snippet": "Explore the powerful features of our admin dashboard.",
    "date": "2025-02-20"
  },
  {
    "id": 3,
    "title": "Blog",
    "snippet": "Read our latest articles on technology and business.",
    "date": "2025-03-10"
  },
  {
    "id": 4,
    "title": "Login System",
    "snippet": "Secure authentication system with two-factor support.",
    "date": "2025-04-05"
  },
  {
    "id": 5,
    "title": "About Us",
    "snippet": "Learn about our company history and mission.",
    "date": "2025-05-12"
  },
  {
    "id": 6,
    "title": "Product Features",
    "snippet": "Discover the key features of our flagship product.",
    "date": "2025-06-25"
  },
  {
    "id": 7,
    "title": "UI Design Principles",
    "snippet": "Best practices for creating intuitive user interfaces.",
    "date": "2025-07-18"
  },
  {
    "id": 8,
    "title": "Tutorial",
    "snippet": "Step-by-step guide to getting started with our platform.",
    "date": "2025-08-30"
  },
  {
    "id": 9,
    "title": "API Documentation",
    "snippet": "Comprehensive documentation for our RESTful API.",
    "date": "2025-09-15"
  },
  {
    "id": 10,
    "title": "Contact Support",
    "snippet": "Get in touch with our support team for assistance.",
    "date": "2025-10-22"
  }
];

// 搜索模拟数据
async function searchMockData(query) {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, Math.random() * 200 + 100));
  
  const lowerQuery = query.toLowerCase();
  return mockData.filter(item => 
    item.title.toLowerCase().includes(lowerQuery) ||
    item.snippet.toLowerCase().includes(lowerQuery)
  );
}

// 显示搜索结果
function displayResults(results, container) {
  if (results.length === 0) {
    container.innerHTML = `
      <div class="search-widget-no-results">
        <div class="search-widget-no-results-icon">🔍</div>
        <div class="search-widget-no-results-text">No results found</div>
      </div>
    `;
  } else {
    container.innerHTML = results.map(result => `
      <div class="search-widget-result-item">
        <div class="search-widget-result-title">${result.title}</div>
        <div class="search-widget-result-snippet">${result.snippet}</div>
        ${result.date ? `<div class="search-widget-result-date">${result.date}</div>` : ''}
      </div>
    `).join('');
  }
  
  container.style.display = 'block';
}

// 设置搜索框演示
function setupSearchDemo(inputId, resultsId) {
  const input = document.getElementById(inputId);
  const results = document.getElementById(resultsId);
  let timeoutId;
  
  // 输入事件
  input.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    
    // 清除之前的超时
    clearTimeout(timeoutId);
    
    if (!query) {
      results.style.display = 'none';
      return;
    }
    
    // 防抖处理
    timeoutId = setTimeout(async () => {
      const searchResults = await searchMockData(query);
      displayResults(searchResults, results);
    }, 300);
  });
  
  // 焦点事件
  input.addEventListener('focus', async () => {
    const query = input.value.trim();
    if (query) {
      const searchResults = await searchMockData(query);
      displayResults(searchResults, results);
    }
  });
  
  // 点击结果项事件
  results.addEventListener('click', (e) => {
    const resultItem = e.target.closest('.search-widget-result-item');
    if (resultItem) {
      // 这里可以添加结果项点击后的处理逻辑
      console.log('Result clicked:', resultItem.textContent);
      // 关闭结果
      results.style.display = 'none';
    }
  });
}

// 设置关键词标签点击事件
function setupKeywordTags() {
  const tags = document.querySelectorAll('.suggestion-tag');
  
  tags.forEach(tag => {
    tag.addEventListener('click', () => {
      const keyword = tag.dataset.keyword;
      
      // 填充到两个搜索框
      const lightInput = document.getElementById('light-theme-input');
      const darkInput = document.getElementById('dark-theme-input');
      
      lightInput.value = keyword;
      darkInput.value = keyword;
      
      // 触发搜索
      lightInput.dispatchEvent(new Event('input'));
      darkInput.dispatchEvent(new Event('input'));
      
      // 焦点设置到第一个搜索框
      lightInput.focus();
    });
  });
}

// 点击外部关闭结果
function setupClickOutside() {
  document.addEventListener('click', (e) => {
    const resultsContainers = document.querySelectorAll('.search-widget-results');
    const inputs = document.querySelectorAll('.search-widget-input');
    
    let clickedInside = false;
    inputs.forEach(input => {
      if (input.contains(e.target)) {
        clickedInside = true;
      }
    });
    
    resultsContainers.forEach(results => {
      if (results.contains(e.target)) {
        clickedInside = true;
      }
    });
    
    if (!clickedInside) {
      resultsContainers.forEach(results => {
        results.style.display = 'none';
      });
    }
  });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
  // 设置搜索演示
  setupSearchDemo('light-theme-input', 'light-theme-results');
  setupSearchDemo('dark-theme-input', 'dark-theme-results');
  
  // 设置关键词标签
  setupKeywordTags();
  
  // 设置点击外部关闭结果
  setupClickOutside();
  
  console.log('Demo initialized successfully!');
});
