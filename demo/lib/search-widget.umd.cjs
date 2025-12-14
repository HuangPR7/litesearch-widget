(function(a,d){typeof exports=="object"&&typeof module<"u"?d(exports):typeof define=="function"&&define.amd?define(["exports"],d):(a=typeof globalThis<"u"?globalThis:a||self,d(a.MeilisearchWidget={}))})(this,function(a){"use strict";function d(r,e=200){let t;return(...i)=>(clearTimeout(t),new Promise(s=>{t=setTimeout(()=>{s(r(...i))},e)}))}function u(r,e){if(!e||!r)return r;const t=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),i=new RegExp(`(${t})`,"gi");return r.replace(i,"<mark>$1</mark>")}function m(r,e,t=150){if(!e||!r)return r.slice(0,t)+(r.length>t?"...":"");const i=e.replace(/[.*+?^${}()|[\]]/g,"$&"),l=new RegExp(`(?:[^.]*?${i}[^.]*.|[^.]*$)`,"gi").exec(r);if(l){let o=l[0];return o.length>t&&(o=o.slice(0,t)+"..."),u(o,e)}return r.slice(0,t)+(r.length>t?"...":"")}function f(r){const e={};for(const t of r.attributes)if(t.name.startsWith("data-")){const i=t.name.replace("data-","").replace(/-([a-z])/g,(l,o)=>o.toUpperCase());let s=t.value;s==="true"&&(s=!0),s==="false"&&(s=!1),!isNaN(s)&&s!==""&&(s=Number(s)),e[i]=s}return e}class c{constructor(e){this.element=e,this.config=this.parseConfig(),this.isOpen=!1,this.selectedIndex=-1,this.currentResults=[],this.currentPage=1,this.hasMoreResults=!0,this.debouncedSearch=d(this.search.bind(this),this.config.debounce||200),this.init()}parseConfig(){const e=f(this.element),t={en:{placeholder:"Search...",noResults:"No results found",loadMore:"Load More",loadMoreAria:"Load more results",searching:"Searching...",error:"An error occurred during search",ariaLabel:"Search"},zh:{placeholder:"搜索...",noResults:"没有找到结果",loadMore:"加载更多",loadMoreAria:"加载更多结果",searching:"搜索中...",error:"搜索过程中发生错误",ariaLabel:"搜索"}},i=e.lang||e.language||"en",s=t[i]||t.en,l={placeholder:e.placeholder||s.placeholder,noResults:e.noResultsText||s.noResults,loadMore:e.loadMoreText||s.loadMore,loadMoreAria:e.loadMoreAria||s.loadMoreAria,searching:e.searchingText||s.searching,error:e.errorText||s.error,ariaLabel:e.ariaLabel||s.ariaLabel};return{host:e.meiliHost,apiKey:e.apiKey,indexName:e.indexName||"posts",lang:i,translations:l,perPage:e.perPage||10,fuzzy:e.fuzzy!==!1,filters:e.filters||"",sort:e.sort||"",debounce:e.debounce||200,enablePagination:e.enablePagination!==!1,highlight:e.highlight!==!1,proxyMode:e.proxyMode||!1,...e}}init(){this.render(),this.bindEvents(),this.injectStyles()}render(){const{placeholder:e,ariaLabel:t}=this.config.translations;this.element.innerHTML=`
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
            placeholder="${e}" 
            autocomplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded="false"
            aria-label="${t}"
            aria-activedescendant=""
            id="${this.element.id}-input"
          />
        </div>
        <div 
          class="meili-widget-results" 
          role="listbox"
          aria-label="${t} results"
          id="${this.element.id}-results"
          aria-live="polite"
        ></div>
      </div>
    `,this.input=this.element.querySelector(".meili-widget-input"),this.resultsContainer=this.element.querySelector(".meili-widget-results"),this.input.setAttribute("aria-controls",`${this.element.id}-results`)}injectStyles(){if(document.querySelector('link[href*="meili-search-widget.css"]'))return;const e=document.getElementById("meili-widget-styles");e&&e.remove();const t=`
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
    `,i=document.createElement("style");i.id="meili-widget-styles",i.textContent=t,document.head.appendChild(i)}bindEvents(){this.input.addEventListener("input",e=>{this.currentPage=1,this.hasMoreResults=!0,this.debouncedSearch(e.target.value)}),this.input.addEventListener("focus",()=>{this.input.value.trim()&&this.debouncedSearch(this.input.value)}),document.addEventListener("click",e=>{this.element.contains(e.target)||this.closeResults()}),this.input.addEventListener("keydown",e=>{const t=this.resultsContainer.querySelectorAll(".meili-widget-result-item"),i=t.length;switch(e.key){case"ArrowDown":e.preventDefault(),this.navigateResults("down",t,i);break;case"ArrowUp":e.preventDefault(),this.navigateResults("up",t,i);break;case"Enter":e.preventDefault(),this.selectResult(t);break;case"Escape":e.preventDefault(),this.closeResults();break;case"Tab":this.isOpen&&this.closeResults();break;case"Home":e.preventDefault(),this.setSelectedIndex(0,t);break;case"End":e.preventDefault(),this.setSelectedIndex(t.length-1,t);break}}),this.resultsContainer.addEventListener("click",e=>{const t=e.target.closest(".meili-widget-result-item");t&&this.selectResult([t])}),this.resultsContainer.addEventListener("focusin",e=>{const t=e.target.closest(".meili-widget-result-item");if(t){const i=Array.from(this.resultsContainer.querySelectorAll(".meili-widget-result-item")),s=i.indexOf(t);this.setSelectedIndex(s,i)}})}navigateResults(e,t,i){if(i===0)return;let s;e==="down"?s=this.selectedIndex<i-1?this.selectedIndex+1:0:s=this.selectedIndex>0?this.selectedIndex-1:i-1,this.setSelectedIndex(s,t)}setSelectedIndex(e,t){this.selectedIndex=e,this.input.setAttribute("aria-activedescendant",`${this.element.id}-result-${e}`),t.forEach((i,s)=>{s===e?(i.classList.add("selected"),i.setAttribute("aria-selected","true"),i.scrollIntoView({block:"nearest"})):(i.classList.remove("selected"),i.setAttribute("aria-selected","false"))})}selectResult(e){const t=this.resultsContainer.querySelector(".selected")||e[0];if(t){const i=this.currentResults[Array.from(e).indexOf(t)];i&&(this.dispatchSearchResultEvent({hits:this.currentResults,selectedResult:i,query:this.input.value,totalHits:this.totalHits||this.currentResults.length}),this.closeResults(),this.input.focus())}}dispatchSearchResultEvent(e){const t=new CustomEvent("meili-search-result",{detail:{...e,widget:this},bubbles:!0,cancelable:!0});this.element.dispatchEvent(t)}async search(e){if(!e.trim()){this.closeResults();return}this.showLoading();try{const t=await this.fetchResults(e);this.currentResults=this.currentPage===1?t.hits:[...this.currentResults,...t.hits],this.totalHits=t.estimatedTotalHits||t.totalHits||this.currentResults.length,this.hasMoreResults=t.hits.length===this.config.perPage,this.renderResults(this.currentResults,t),this.input.setAttribute("aria-expanded","true"),this.input.setAttribute("aria-activedescendant",""),this.isOpen=!0,this.dispatchSearchResultEvent({hits:this.currentResults,query:e,estimatedTotalHits:this.totalHits,processingTimeMs:t.processingTimeMs||0})}catch(t){this.renderError(this.config.translations.error),console.error("Meilisearch widget error:",t)}}async fetchResults(e){try{if(this.config.proxyMode){const t=await fetch("/api/search",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:e,limit:this.config.perPage,offset:(this.currentPage-1)*this.config.perPage,filter:this.config.filters||void 0,sort:this.config.sort||void 0,indexName:this.config.indexName})});if(!t.ok)throw new Error(`Proxy API error: ${t.status}`);return await t.json()}else{const t=this.config.host.includes("indexes")?this.config.host:`${this.config.host}/indexes/${this.config.indexName}/search`,i=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json",...this.config.apiKey?{Authorization:`Bearer ${this.config.apiKey}`}:{}},body:JSON.stringify({q:e,limit:this.config.perPage,offset:(this.currentPage-1)*this.config.perPage,filter:this.config.filters||void 0,sort:this.config.sort||void 0,matchingStrategy:this.config.fuzzy?"all":"last",attributesToHighlight:["title","body"],attributesToSnippet:["body:10"]})});if(!i.ok)throw new Error(`Meilisearch API error: ${i.status}`);return await i.json()}}catch(t){throw t.message.includes("Failed to fetch")||t.message.includes("ERR_CONNECTION_REFUSED")?new Error(`无法连接到Meilisearch服务器。请确保：
1. Meilisearch已在${this.config.host}运行
2. 网络连接正常
3. 服务器配置正确`):t}}renderResults(e,t){const{noResults:i,loadMore:s,loadMoreAria:l}=this.config.translations;if(e.length===0){this.resultsContainer.innerHTML=`<div class="meili-widget-no-results" role="status" aria-live="polite">${i}</div>`;return}const o=e.map((n,p)=>{const w=this.config.highlight?u(n.title,t.query):n.title,b=this.config.highlight?m(n.body||n.content||"",t.query):(n.body||n.content||"").slice(0,150)+"...";return`
        <div 
          class="meili-widget-result-item" 
          role="option"
          aria-selected="false"
          id="${this.element.id}-result-${p}"
          tabindex="-1"
          data-index="${p}"
        >
          <div class="meili-widget-result-title">${w}</div>
          <div class="meili-widget-result-snippet">${b}</div>
          ${n.date?`<div class="meili-widget-result-meta">${n.date}</div>`:""}
        </div>
      `}).join("");let h="";this.config.enablePagination&&this.hasMoreResults&&(h=`
        <button 
          class="meili-widget-load-more" 
          onclick="this.widget.loadMore()"
          aria-label="${l}"
        >
          ${s}
        </button>
      `),this.resultsContainer.innerHTML=o+h;const g=this.resultsContainer.querySelector(".meili-widget-load-more");g&&(g.widget=this),this.selectedIndex=-1,this.input.setAttribute("aria-activedescendant",""),this.input.setAttribute("aria-expanded","true"),this.isOpen=!0}async loadMore(){this.currentPage++,await this.debouncedSearch(this.input.value)}showLoading(){const{searching:e}=this.config.translations;if(this.currentPage===1)this.resultsContainer.innerHTML=`<div class="meili-widget-loading" role="status" aria-live="polite">${e}</div>`,this.input.setAttribute("aria-expanded","true"),this.isOpen=!0;else{const t=this.resultsContainer.querySelector(".meili-widget-load-more");t&&(t.textContent=e,t.disabled=!0,t.setAttribute("aria-busy","true"))}}renderError(e){const{error:t}=this.config.translations;this.resultsContainer.innerHTML=`<div class="meili-widget-error" role="alert" aria-live="assertive">${e||t}</div>`,this.input.setAttribute("aria-expanded","true"),this.isOpen=!0}closeResults(){this.resultsContainer.innerHTML="",this.isOpen=!1,this.selectedIndex=-1,this.currentResults=[],this.currentPage=1,this.hasMoreResults=!0,this.input.setAttribute("aria-expanded","false"),this.input.setAttribute("aria-activedescendant","")}clearResults(){this.closeResults()}destroy(){this.clearResults(),this.element.innerHTML="",document.removeEventListener("click",this.handleClickOutside)}}document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll("[data-meili-search]").forEach(e=>{new c(e)})}),typeof define=="function"&&define.amd?define(()=>c):typeof module<"u"&&module.exports?module.exports=c:typeof window<"u"&&(window.MeilisearchWidget=c),a.default=c,Object.defineProperties(a,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
