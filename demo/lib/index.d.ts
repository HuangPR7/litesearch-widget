// 主入口类型声明

// 定义基本类型
interface SearchOptions {
  host: string;
  apiKey?: string;
  indexName?: string;
  placeholder?: string;
  perPage?: number;
  fuzzy?: boolean;
  filters?: string;
  sort?: string;
  debounce?: number;
  enablePagination?: boolean;
  highlight?: boolean;
  proxyMode?: boolean;
  lang?: string;
  translations?: {
    placeholder?: string;
    noResults?: string;
    loadMore?: string;
    loadMoreAria?: string;
    searching?: string;
    error?: string;
    ariaLabel?: string;
  };
  noResultsText?: string;
  loadMoreText?: string;
  loadMoreAria?: string;
  searchingText?: string;
  errorText?: string;
  ariaLabel?: string;
  [key: string]: any;
}

interface SearchResult {
  id: string | number;
  title: string;
  body?: string;
  content?: string;
  date?: string;
  [key: string]: any;
}

interface SearchResponse {
  hits: SearchResult[];
  estimatedTotalHits?: number;
  totalHits?: number;
  processingTimeMs?: number;
  query: string;
}

// 主类声明
export declare class MeiliSearchWidget {
  constructor(container: HTMLElement | string, options?: SearchOptions);
  destroy(): void;
}

// 全局变量声明
declare global {
  interface Window {
    MeiliSearchWidget: typeof MeiliSearchWidget;
  }
}

export default MeiliSearchWidget;

// React 类型声明
export interface MeiliSearchWidgetProps {
  host: string;
  apiKey?: string;
  indexName?: string;
  placeholder?: string;
  limit?: number;
  perPage?: number;
  fuzzy?: boolean;
  filters?: string;
  sort?: string;
  className?: string;
  onResult?: (results: SearchResponse) => void;
  onSelect?: (result: SearchResult) => void;
  ariaLabel?: string;
  lang?: string;
  translations?: {
    placeholder?: string;
    noResults?: string;
    loadMore?: string;
    loadMoreAria?: string;
    searching?: string;
    error?: string;
    ariaLabel?: string;
  };
  noResultsText?: string;
  loadMoreText?: string;
  loadMoreAria?: string;
  searchingText?: string;
  errorText?: string;
  analytics?:
    | boolean
    | {
        enabled?: boolean;
        endpoint?: string;
        onSearch?: (data: any) => void;
        onClickResult?: (data: any) => void;
      };
  enableAnalytics?: boolean;
  analyticsEndpoint?: string;
  onSearch?: (data: any) => void;
  onClickResult?: (data: any) => void;
}

// React 子路径导出
declare module 'meili-search-widget/react' {
  // 直接声明组件类型，不依赖 React 命名空间
  const MeiliSearchWidget: any;

  export default MeiliSearchWidget;
  export type { MeiliSearchWidgetProps };
}
