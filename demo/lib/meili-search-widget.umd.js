var It=Object.defineProperty;var bt=(d,c,u)=>c in d?It(d,c,{enumerable:!0,configurable:!0,writable:!0,value:u}):d[c]=u;var l=(d,c,u)=>(bt(d,typeof c!="symbol"?c+"":c,u),u),B=(d,c,u)=>{if(!c.has(d))throw TypeError("Cannot "+u)};var i=(d,c,u)=>(B(d,c,"read from private field"),u?u.call(d):c.get(d)),m=(d,c,u)=>{if(c.has(d))throw TypeError("Cannot add the same private member more than once");c instanceof WeakSet?c.add(d):c.set(d,u)},g=(d,c,u,L)=>(B(d,c,"write to private field"),L?L.call(d,u):c.set(d,u),u);var w=(d,c,u)=>(B(d,c,"access private method"),u);(function(d,c){typeof exports=="object"&&typeof module<"u"?c(exports):typeof define=="function"&&define.amd?define(["exports"],c):(d=typeof globalThis<"u"?globalThis:d||self,c(d.MeiliSearchWidget={}))})(this,function(d){var k,x,y,b,V,st,C,z,T,N,F,it,S,M,$,v,a,R,A,f,O,P,D;"use strict";const c={INDEX_CREATION_FAILED:"index_creation_failed",MISSING_INDEX_UID:"missing_index_uid",INDEX_ALREADY_EXISTS:"index_already_exists",INDEX_NOT_FOUND:"index_not_found",INVALID_INDEX_UID:"invalid_index_uid",INDEX_NOT_ACCESSIBLE:"index_not_accessible",INVALID_INDEX_OFFSET:"invalid_index_offset",INVALID_INDEX_LIMIT:"invalid_index_limit",INVALID_STATE:"invalid_state",PRIMARY_KEY_INFERENCE_FAILED:"primary_key_inference_failed",INDEX_PRIMARY_KEY_ALREADY_EXISTS:"index_primary_key_already_exists",INVALID_INDEX_PRIMARY_KEY:"invalid_index_primary_key",DOCUMENTS_FIELDS_LIMIT_REACHED:"document_fields_limit_reached",MISSING_DOCUMENT_ID:"missing_document_id",INVALID_DOCUMENT_ID:"invalid_document_id",INVALID_CONTENT_TYPE:"invalid_content_type",MISSING_CONTENT_TYPE:"missing_content_type",INVALID_DOCUMENT_FIELDS:"invalid_document_fields",INVALID_DOCUMENT_LIMIT:"invalid_document_limit",INVALID_DOCUMENT_OFFSET:"invalid_document_offset",INVALID_DOCUMENT_FILTER:"invalid_document_filter",MISSING_DOCUMENT_FILTER:"missing_document_filter",INVALID_DOCUMENT_VECTORS_FIELD:"invalid_document_vectors_field",PAYLOAD_TOO_LARGE:"payload_too_large",MISSING_PAYLOAD:"missing_payload",MALFORMED_PAYLOAD:"malformed_payload",NO_SPACE_LEFT_ON_DEVICE:"no_space_left_on_device",INVALID_STORE_FILE:"invalid_store_file",INVALID_RANKING_RULES:"missing_document_id",INVALID_REQUEST:"invalid_request",INVALID_DOCUMENT_GEO_FIELD:"invalid_document_geo_field",INVALID_SEARCH_Q:"invalid_search_q",INVALID_SEARCH_OFFSET:"invalid_search_offset",INVALID_SEARCH_LIMIT:"invalid_search_limit",INVALID_SEARCH_PAGE:"invalid_search_page",INVALID_SEARCH_HITS_PER_PAGE:"invalid_search_hits_per_page",INVALID_SEARCH_ATTRIBUTES_TO_RETRIEVE:"invalid_search_attributes_to_retrieve",INVALID_SEARCH_ATTRIBUTES_TO_CROP:"invalid_search_attributes_to_crop",INVALID_SEARCH_CROP_LENGTH:"invalid_search_crop_length",INVALID_SEARCH_ATTRIBUTES_TO_HIGHLIGHT:"invalid_search_attributes_to_highlight",INVALID_SEARCH_SHOW_MATCHES_POSITION:"invalid_search_show_matches_position",INVALID_SEARCH_FILTER:"invalid_search_filter",INVALID_SEARCH_SORT:"invalid_search_sort",INVALID_SEARCH_FACETS:"invalid_search_facets",INVALID_SEARCH_HIGHLIGHT_PRE_TAG:"invalid_search_highlight_pre_tag",INVALID_SEARCH_HIGHLIGHT_POST_TAG:"invalid_search_highlight_post_tag",INVALID_SEARCH_CROP_MARKER:"invalid_search_crop_marker",INVALID_SEARCH_MATCHING_STRATEGY:"invalid_search_matching_strategy",INVALID_SEARCH_VECTOR:"invalid_search_vector",INVALID_SEARCH_ATTRIBUTES_TO_SEARCH_ON:"invalid_search_attributes_to_search_on",BAD_REQUEST:"bad_request",DOCUMENT_NOT_FOUND:"document_not_found",INTERNAL:"internal",INVALID_API_KEY:"invalid_api_key",INVALID_API_KEY_DESCRIPTION:"invalid_api_key_description",INVALID_API_KEY_ACTIONS:"invalid_api_key_actions",INVALID_API_KEY_INDEXES:"invalid_api_key_indexes",INVALID_API_KEY_EXPIRES_AT:"invalid_api_key_expires_at",API_KEY_NOT_FOUND:"api_key_not_found",IMMUTABLE_API_KEY_UID:"immutable_api_key_uid",IMMUTABLE_API_KEY_ACTIONS:"immutable_api_key_actions",IMMUTABLE_API_KEY_INDEXES:"immutable_api_key_indexes",IMMUTABLE_API_KEY_EXPIRES_AT:"immutable_api_key_expires_at",IMMUTABLE_API_KEY_CREATED_AT:"immutable_api_key_created_at",IMMUTABLE_API_KEY_UPDATED_AT:"immutable_api_key_updated_at",MISSING_AUTHORIZATION_HEADER:"missing_authorization_header",UNRETRIEVABLE_DOCUMENT:"unretrievable_document",MAX_DATABASE_SIZE_LIMIT_REACHED:"database_size_limit_reached",TASK_NOT_FOUND:"task_not_found",DUMP_PROCESS_FAILED:"dump_process_failed",DUMP_NOT_FOUND:"dump_not_found",INVALID_SWAP_DUPLICATE_INDEX_FOUND:"invalid_swap_duplicate_index_found",INVALID_SWAP_INDEXES:"invalid_swap_indexes",MISSING_SWAP_INDEXES:"missing_swap_indexes",MISSING_MASTER_KEY:"missing_master_key",INVALID_TASK_TYPES:"invalid_task_types",INVALID_TASK_UIDS:"invalid_task_uids",INVALID_TASK_STATUSES:"invalid_task_statuses",INVALID_TASK_LIMIT:"invalid_task_limit",INVALID_TASK_FROM:"invalid_task_from",INVALID_TASK_CANCELED_BY:"invalid_task_canceled_by",MISSING_TASK_FILTERS:"missing_task_filters",TOO_MANY_OPEN_FILES:"too_many_open_files",IO_ERROR:"io_error",INVALID_TASK_INDEX_UIDS:"invalid_task_index_uids",IMMUTABLE_INDEX_UID:"immutable_index_uid",IMMUTABLE_INDEX_CREATED_AT:"immutable_index_created_at",IMMUTABLE_INDEX_UPDATED_AT:"immutable_index_updated_at",INVALID_SETTINGS_DISPLAYED_ATTRIBUTES:"invalid_settings_displayed_attributes",INVALID_SETTINGS_SEARCHABLE_ATTRIBUTES:"invalid_settings_searchable_attributes",INVALID_SETTINGS_FILTERABLE_ATTRIBUTES:"invalid_settings_filterable_attributes",INVALID_SETTINGS_SORTABLE_ATTRIBUTES:"invalid_settings_sortable_attributes",INVALID_SETTINGS_RANKING_RULES:"invalid_settings_ranking_rules",INVALID_SETTINGS_STOP_WORDS:"invalid_settings_stop_words",INVALID_SETTINGS_SYNONYMS:"invalid_settings_synonyms",INVALID_SETTINGS_DISTINCT_ATTRIBUTE:"invalid_settings_distinct_attribute",INVALID_SETTINGS_TYPO_TOLERANCE:"invalid_settings_typo_tolerance",INVALID_SETTINGS_FACETING:"invalid_settings_faceting",INVALID_SETTINGS_PAGINATION:"invalid_settings_pagination",INVALID_SETTINGS_SEARCH_CUTOFF_MS:"invalid_settings_search_cutoff_ms",INVALID_SETTINGS_LOCALIZED_ATTRIBUTES:"invalid_settings_localized_attributes",INVALID_TASK_BEFORE_ENQUEUED_AT:"invalid_task_before_enqueued_at",INVALID_TASK_AFTER_ENQUEUED_AT:"invalid_task_after_enqueued_at",INVALID_TASK_BEFORE_STARTED_AT:"invalid_task_before_started_at",INVALID_TASK_AFTER_STARTED_AT:"invalid_task_after_started_at",INVALID_TASK_BEFORE_FINISHED_AT:"invalid_task_before_finished_at",INVALID_TASK_AFTER_FINISHED_AT:"invalid_task_after_finished_at",MISSING_API_KEY_ACTIONS:"missing_api_key_actions",MISSING_API_KEY_INDEXES:"missing_api_key_indexes",MISSING_API_KEY_EXPIRES_AT:"missing_api_key_expires_at",INVALID_API_KEY_LIMIT:"invalid_api_key_limit",INVALID_API_KEY_OFFSET:"invalid_api_key_offset",INVALID_FACET_SEARCH_FACET_NAME:"invalid_facet_search_facet_name",MISSING_FACET_SEARCH_FACET_NAME:"missing_facet_search_facet_name",INVALID_FACET_SEARCH_FACET_QUERY:"invalid_facet_search_facet_query",INVALID_SEARCH_RANKING_SCORE_THRESHOLD:"invalid_search_ranking_score_threshold",INVALID_SIMILAR_RANKING_SCORE_THRESHOLD:"invalid_similar_ranking_score_threshold"};class u extends Error{constructor(){super(...arguments);l(this,"name","MeiliSearchError")}}class L extends u{constructor(e,s){super((s==null?void 0:s.message)??`${e.status}: ${e.statusText}`);l(this,"name","MeiliSearchApiError");l(this,"cause");l(this,"response");this.response=e,s!==void 0&&(this.cause=s)}}class X extends u{constructor(e,s){super(`Request to ${e} has failed`,{cause:s});l(this,"name","MeiliSearchRequestError")}}class W extends u{constructor(e,s){super(`request timed out after ${e}ms`);l(this,"name","MeiliSearchRequestTimeOutError");l(this,"cause");this.cause={timeout:e,requestInit:s}}}class at extends u{constructor(e,s){super(`timeout of ${s}ms has exceeded on task ${e} when waiting for it to be resolved.`);l(this,"name","MeiliSearchTaskTimeOutError");l(this,"cause");this.cause={taskUid:e,timeout:s}}}const rt={version:"0.54.0"};function nt(o){return o.startsWith("https://")||o.startsWith("http://")?o:`http://${o}`}function ot(o){return o.endsWith("/")||(o+="/"),o}function ht(o,t){for(const[e,s]of Object.entries(t))s!=null&&o.set(e,Array.isArray(s)?s.join():s instanceof Date?s.toISOString():String(s))}function dt(o,t){const e="X-Meilisearch-Client",s=`Meilisearch JavaScript (v${rt.version})`,r="Content-Type",n="Authorization",h=new Headers(t);if(o.apiKey&&!h.has(n)&&h.set(n,`Bearer ${o.apiKey}`),h.has(r)||h.set(r,"application/json"),o.clientAgents!==void 0){const _=o.clientAgents.concat(s);h.set(e,_.join(" ; "))}else h.set(e,s);return h}const q=Symbol("<timeout>");function j(o,t){const{signal:e}=o,s=new AbortController;if(e!=null){let r=null;if(e.aborted)s.abort(e.reason);else{const n=()=>s.abort(e.reason);e.addEventListener("abort",n,{once:!0}),r=()=>e.removeEventListener("abort",n),s.signal.addEventListener("abort",r,{once:!0})}return()=>{if(e.aborted)return;const n=setTimeout(()=>s.abort(q),t),h=()=>{clearTimeout(n),r!==null&&s.signal.removeEventListener("abort",r)};return e.addEventListener("abort",h,{once:!0}),()=>{e.removeEventListener("abort",h),h()}}}return o.signal=s.signal,()=>{const r=setTimeout(()=>s.abort(q),t);return()=>clearTimeout(r)}}class U{constructor(t){m(this,V);m(this,C);m(this,T);m(this,F);m(this,k,void 0);m(this,x,void 0);m(this,y,void 0);m(this,b,void 0);var s;const e=ot(nt(t.host));try{g(this,k,new URL(e))}catch(r){throw new u("The provided host is not valid",{cause:r})}g(this,x,{...t.requestInit,headers:dt(t,(s=t.requestInit)==null?void 0:s.headers)}),g(this,y,t.httpClient),g(this,b,t.timeout)}get(t){return w(this,T,N).call(this,t)}post(t){return w(this,T,N).call(this,{...t,method:"POST"})}put(t){return w(this,T,N).call(this,{...t,method:"PUT"})}patch(t){return w(this,T,N).call(this,{...t,method:"PATCH"})}delete(t){return w(this,T,N).call(this,{...t,method:"DELETE"})}postStream(t){return w(this,F,it).call(this,{...t,method:"POST"})}}k=new WeakMap,x=new WeakMap,y=new WeakMap,b=new WeakMap,V=new WeakSet,st=function(t,e){if(t===void 0&&e===void 0)return i(this,x).headers;const s=new Headers(t);e!==void 0&&!s.has("Content-Type")&&s.set("Content-Type",e);for(const[r,n]of i(this,x).headers)s.has(r)||s.set(r,n);return s},C=new WeakSet,z=function({path:t,method:e,params:s,contentType:r,body:n,extraRequestInit:h}){const _=new URL(t,i(this,k));s!==void 0&&ht(_.searchParams,s);const p={method:e,body:r===void 0||typeof n!="string"?JSON.stringify(n):n,...h,...i(this,x),headers:w(this,V,st).call(this,h==null?void 0:h.headers,r)};return{url:_,init:p}},T=new WeakSet,N=async function(t){const{url:e,init:s}=w(this,C,z).call(this,t),r=i(this,b)!==void 0?j(s,i(this,b)):null,n=r==null?void 0:r();let h,_;try{if(i(this,y)!==void 0)return await i(this,y).call(this,e,s);h=await fetch(e,s),_=await h.text()}catch(I){throw new X(e.toString(),Object.is(I,q)?new W(i(this,b),s):I)}finally{n==null||n()}const p=_===""?void 0:JSON.parse(_);if(!h.ok)throw new L(h,p);return p},F=new WeakSet,it=async function(t){const{url:e,init:s}=w(this,C,z).call(this,t),r=i(this,b)!==void 0?j(s,i(this,b)):null,n=r==null?void 0:r();let h;try{if(i(this,y)!==void 0){const _=await i(this,y).call(this,e,s);if(!(_ instanceof ReadableStream))throw new u("Custom HTTP client must return a ReadableStream for streaming requests");return _}h=await fetch(e,s)}catch(_){throw new X(e.toString(),Object.is(_,q)?new W(i(this,b),s):_)}finally{n==null||n()}if(!h.ok){const _=await h.text(),p=_===""?void 0:JSON.parse(_);throw new L(h,p)}if(!h.body)throw new u("Response body is null - server did not return a readable stream");return h.body};const Q=Symbol("<task timeout>");function J(o){return function(t){return Object.defineProperty(t,"waitTask",{async value(e){return await o.waitForTask(await t,e)}})}}const ct=o=>typeof o=="number"?o:o.taskUid;class K{constructor(t,e){m(this,S,void 0);m(this,M,void 0);m(this,$,void 0);m(this,v,void 0);g(this,S,t),g(this,M,(e==null?void 0:e.timeout)??5e3),g(this,$,(e==null?void 0:e.interval)??50),g(this,v,J(this))}async getTask(t,e){return await i(this,S).get({path:`tasks/${t}`,extraRequestInit:e})}async getTasks(t){return await i(this,S).get({path:"tasks",params:t})}async waitForTask(t,e){const s=ct(t),r=(e==null?void 0:e.timeout)??i(this,M),n=(e==null?void 0:e.interval)??i(this,$),h=r>0?new AbortController:null,_=h!==null?setTimeout(()=>void h.abort(Q),r):void 0;try{for(;;){const p=await this.getTask(s,{signal:h==null?void 0:h.signal});if(p.status!=="enqueued"&&p.status!=="processing")return clearTimeout(_),p;n>0&&await new Promise(I=>setTimeout(I,n))}}catch(p){throw Object.is(p.cause,Q)?new at(s,r):p}}async*waitForTasksIter(t,e){for await(const s of t)yield await this.waitForTask(s,e)}async waitForTasks(...t){const e=[];for await(const s of this.waitForTasksIter(...t))e.push(s);return e}cancelTasks(t){return i(this,v).call(this,i(this,S).post({path:"tasks/cancel",params:t}))}deleteTasks(t){return i(this,v).call(this,i(this,S).delete({path:"tasks",params:t}))}}S=new WeakMap,M=new WeakMap,$=new WeakMap,v=new WeakMap;function G(o,t){const e=J(t);return{post:(...s)=>e(o.post(...s)),put:(...s)=>e(o.put(...s)),patch:(...s)=>e(o.patch(...s)),delete:(...s)=>e(o.delete(...s))}}class E{constructor(t,e,s){l(this,"uid");l(this,"primaryKey");l(this,"createdAt");l(this,"updatedAt");l(this,"httpRequest");l(this,"tasks");m(this,a,void 0);this.uid=e,this.primaryKey=s,this.httpRequest=new U(t),this.tasks=new K(this.httpRequest,t.defaultWaitOptions),g(this,a,G(this.httpRequest,this.tasks))}async search(t,e,s){return await this.httpRequest.post({path:`indexes/${this.uid}/search`,body:{q:t,...e},extraRequestInit:s})}async searchGet(t,e,s){var h,_,p,I,H,tt,et;const n={q:t,...e,filter:(Y=>{if(typeof Y=="string")return Y;if(Array.isArray(Y))throw new u("The filter query parameter should be in string format when using searchGet")})(e==null?void 0:e.filter),sort:(h=e==null?void 0:e.sort)==null?void 0:h.join(","),facets:(_=e==null?void 0:e.facets)==null?void 0:_.join(","),attributesToRetrieve:(p=e==null?void 0:e.attributesToRetrieve)==null?void 0:p.join(","),attributesToCrop:(I=e==null?void 0:e.attributesToCrop)==null?void 0:I.join(","),attributesToHighlight:(H=e==null?void 0:e.attributesToHighlight)==null?void 0:H.join(","),vector:(tt=e==null?void 0:e.vector)==null?void 0:tt.join(","),attributesToSearchOn:(et=e==null?void 0:e.attributesToSearchOn)==null?void 0:et.join(",")};return await this.httpRequest.get({path:`indexes/${this.uid}/search`,params:n,extraRequestInit:s})}async searchForFacetValues(t,e){return await this.httpRequest.post({path:`indexes/${this.uid}/facet-search`,body:t,extraRequestInit:e})}async searchSimilarDocuments(t){return await this.httpRequest.post({path:`indexes/${this.uid}/similar`,body:t})}async getRawInfo(){const t=await this.httpRequest.get({path:`indexes/${this.uid}`});return this.primaryKey=t.primaryKey,this.updatedAt=new Date(t.updatedAt),this.createdAt=new Date(t.createdAt),t}async fetchInfo(){return await this.getRawInfo(),this}async fetchPrimaryKey(){return this.primaryKey=(await this.getRawInfo()).primaryKey,this.primaryKey}static create(t,e={},s){const r=new U(s);return G(r,new K(r)).post({path:"indexes",body:{...e,uid:t}})}update(t){return i(this,a).patch({path:`indexes/${this.uid}`,body:t})}delete(){return i(this,a).delete({path:`indexes/${this.uid}`})}async getStats(){return await this.httpRequest.get({path:`indexes/${this.uid}/stats`})}async getDocuments(t){const e=`indexes/${this.uid}/documents`;return(t==null?void 0:t.filter)!==void 0?await this.httpRequest.post({path:`${e}/fetch`,body:t}):await this.httpRequest.get({path:e,params:t})}async getDocument(t,e){const s=Array.isArray(e==null?void 0:e.fields)?e.fields.join():void 0;return await this.httpRequest.get({path:`indexes/${this.uid}/documents/${t}`,params:{...e,fields:s}})}addDocuments(t,e){return i(this,a).post({path:`indexes/${this.uid}/documents`,params:e,body:t})}addDocumentsFromString(t,e,s){return i(this,a).post({path:`indexes/${this.uid}/documents`,body:t,params:s,contentType:e})}addDocumentsInBatches(t,e=1e3,s){const r=[];for(let n=0;n<t.length;n+=e)r.push(this.addDocuments(t.slice(n,n+e),s));return r}updateDocuments(t,e){return i(this,a).put({path:`indexes/${this.uid}/documents`,params:e,body:t})}updateDocumentsInBatches(t,e=1e3,s){const r=[];for(let n=0;n<t.length;n+=e)r.push(this.updateDocuments(t.slice(n,n+e),s));return r}updateDocumentsFromString(t,e,s){return i(this,a).put({path:`indexes/${this.uid}/documents`,body:t,params:s,contentType:e})}deleteDocument(t){return i(this,a).delete({path:`indexes/${this.uid}/documents/${t}`})}deleteDocuments(t){const s=!Array.isArray(t)&&typeof t=="object"?"documents/delete":"documents/delete-batch";return i(this,a).post({path:`indexes/${this.uid}/${s}`,body:t})}deleteAllDocuments(){return i(this,a).delete({path:`indexes/${this.uid}/documents`})}updateDocumentsByFunction(t){return i(this,a).post({path:`indexes/${this.uid}/documents/edit`,body:t})}async getSettings(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings`})}updateSettings(t){return i(this,a).patch({path:`indexes/${this.uid}/settings`,body:t})}resetSettings(){return i(this,a).delete({path:`indexes/${this.uid}/settings`})}async getPagination(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/pagination`})}updatePagination(t){return i(this,a).patch({path:`indexes/${this.uid}/settings/pagination`,body:t})}resetPagination(){return i(this,a).delete({path:`indexes/${this.uid}/settings/pagination`})}async getSynonyms(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/synonyms`})}updateSynonyms(t){return i(this,a).put({path:`indexes/${this.uid}/settings/synonyms`,body:t})}resetSynonyms(){return i(this,a).delete({path:`indexes/${this.uid}/settings/synonyms`})}async getStopWords(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/stop-words`})}updateStopWords(t){return i(this,a).put({path:`indexes/${this.uid}/settings/stop-words`,body:t})}resetStopWords(){return i(this,a).delete({path:`indexes/${this.uid}/settings/stop-words`})}async getRankingRules(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/ranking-rules`})}updateRankingRules(t){return i(this,a).put({path:`indexes/${this.uid}/settings/ranking-rules`,body:t})}resetRankingRules(){return i(this,a).delete({path:`indexes/${this.uid}/settings/ranking-rules`})}async getDistinctAttribute(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/distinct-attribute`})}updateDistinctAttribute(t){return i(this,a).put({path:`indexes/${this.uid}/settings/distinct-attribute`,body:t})}resetDistinctAttribute(){return i(this,a).delete({path:`indexes/${this.uid}/settings/distinct-attribute`})}async getFilterableAttributes(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/filterable-attributes`})}updateFilterableAttributes(t){return i(this,a).put({path:`indexes/${this.uid}/settings/filterable-attributes`,body:t})}resetFilterableAttributes(){return i(this,a).delete({path:`indexes/${this.uid}/settings/filterable-attributes`})}async getSortableAttributes(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/sortable-attributes`})}updateSortableAttributes(t){return i(this,a).put({path:`indexes/${this.uid}/settings/sortable-attributes`,body:t})}resetSortableAttributes(){return i(this,a).delete({path:`indexes/${this.uid}/settings/sortable-attributes`})}async getSearchableAttributes(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/searchable-attributes`})}updateSearchableAttributes(t){return i(this,a).put({path:`indexes/${this.uid}/settings/searchable-attributes`,body:t})}resetSearchableAttributes(){return i(this,a).delete({path:`indexes/${this.uid}/settings/searchable-attributes`})}async getDisplayedAttributes(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/displayed-attributes`})}updateDisplayedAttributes(t){return i(this,a).put({path:`indexes/${this.uid}/settings/displayed-attributes`,body:t})}resetDisplayedAttributes(){return i(this,a).delete({path:`indexes/${this.uid}/settings/displayed-attributes`})}async getTypoTolerance(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/typo-tolerance`})}updateTypoTolerance(t){return i(this,a).patch({path:`indexes/${this.uid}/settings/typo-tolerance`,body:t})}resetTypoTolerance(){return i(this,a).delete({path:`indexes/${this.uid}/settings/typo-tolerance`})}async getFaceting(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/faceting`})}updateFaceting(t){return i(this,a).patch({path:`indexes/${this.uid}/settings/faceting`,body:t})}resetFaceting(){return i(this,a).delete({path:`indexes/${this.uid}/settings/faceting`})}async getSeparatorTokens(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/separator-tokens`})}updateSeparatorTokens(t){return i(this,a).put({path:`indexes/${this.uid}/settings/separator-tokens`,body:t})}resetSeparatorTokens(){return i(this,a).delete({path:`indexes/${this.uid}/settings/separator-tokens`})}async getNonSeparatorTokens(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/non-separator-tokens`})}updateNonSeparatorTokens(t){return i(this,a).put({path:`indexes/${this.uid}/settings/non-separator-tokens`,body:t})}resetNonSeparatorTokens(){return i(this,a).delete({path:`indexes/${this.uid}/settings/non-separator-tokens`})}async getDictionary(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/dictionary`})}updateDictionary(t){return i(this,a).put({path:`indexes/${this.uid}/settings/dictionary`,body:t})}resetDictionary(){return i(this,a).delete({path:`indexes/${this.uid}/settings/dictionary`})}async getProximityPrecision(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/proximity-precision`})}updateProximityPrecision(t){return i(this,a).put({path:`indexes/${this.uid}/settings/proximity-precision`,body:t})}resetProximityPrecision(){return i(this,a).delete({path:`indexes/${this.uid}/settings/proximity-precision`})}async getEmbedders(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/embedders`})}updateEmbedders(t){return i(this,a).patch({path:`indexes/${this.uid}/settings/embedders`,body:t})}resetEmbedders(){return i(this,a).delete({path:`indexes/${this.uid}/settings/embedders`})}async getSearchCutoffMs(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/search-cutoff-ms`})}updateSearchCutoffMs(t){return i(this,a).put({path:`indexes/${this.uid}/settings/search-cutoff-ms`,body:t})}resetSearchCutoffMs(){return i(this,a).delete({path:`indexes/${this.uid}/settings/search-cutoff-ms`})}async getLocalizedAttributes(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/localized-attributes`})}updateLocalizedAttributes(t){return i(this,a).put({path:`indexes/${this.uid}/settings/localized-attributes`,body:t})}resetLocalizedAttributes(){return i(this,a).delete({path:`indexes/${this.uid}/settings/localized-attributes`})}async getFacetSearch(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/facet-search`})}updateFacetSearch(t){return i(this,a).put({path:`indexes/${this.uid}/settings/facet-search`,body:t})}resetFacetSearch(){return i(this,a).delete({path:`indexes/${this.uid}/settings/facet-search`})}async getPrefixSearch(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/prefix-search`})}updatePrefixSearch(t){return i(this,a).put({path:`indexes/${this.uid}/settings/prefix-search`,body:t})}resetPrefixSearch(){return i(this,a).delete({path:`indexes/${this.uid}/settings/prefix-search`})}async getChat(){return await this.httpRequest.get({path:`indexes/${this.uid}/settings/chat`})}updateChat(t){return i(this,a).patch({path:`indexes/${this.uid}/settings/chat`,body:t})}}a=new WeakMap;class ut{constructor(t){m(this,R,void 0);g(this,R,t)}async getBatch(t){return await i(this,R).get({path:`batches/${t}`})}async getBatches(t){return await i(this,R).get({path:"batches",params:t})}}R=new WeakMap;class lt{constructor(t,e){m(this,A,void 0);m(this,f,void 0);g(this,A,t),g(this,f,e)}async get(){return await i(this,A).get({path:`chats/${i(this,f)}/settings`})}async update(t){return await i(this,A).patch({path:`chats/${i(this,f)}/settings`,body:t})}async reset(){await i(this,A).delete({path:`chats/${i(this,f)}/settings`})}async streamCompletion(t){if(!t.stream)throw new Error("The SDK only supports streaming");return await i(this,A).postStream({path:`chats/${i(this,f)}/chat/completions`,body:t})}}A=new WeakMap,f=new WeakMap;class _t{constructor(t){l(this,"config");l(this,"httpRequest");m(this,O,void 0);m(this,P,void 0);m(this,D,void 0);this.config=t,this.httpRequest=new U(t),g(this,O,new K(this.httpRequest,t.defaultWaitOptions)),g(this,P,new ut(this.httpRequest)),g(this,D,G(this.httpRequest,this.tasks))}get tasks(){return i(this,O)}get batches(){return i(this,P)}index(t){return new E(this.config,t)}async getIndex(t){return new E(this.config,t).fetchInfo()}async getRawIndex(t){return new E(this.config,t).getRawInfo()}async getIndexes(t){const e=await this.getRawIndexes(t),s=e.results.map(r=>new E(this.config,r.uid,r.primaryKey));return{...e,results:s}}async getRawIndexes(t){return await this.httpRequest.get({path:"indexes",params:t})}createIndex(t,e){return E.create(t,e,this.config)}updateIndex(t,e){return new E(this.config,t).update(e)}deleteIndex(t){return new E(this.config,t).delete()}async deleteIndexIfExists(t){var e;try{return await this.deleteIndex(t),!0}catch(s){if(((e=s==null?void 0:s.cause)==null?void 0:e.code)===c.INDEX_NOT_FOUND)return!1;throw s}}swapIndexes(t){return i(this,D).post({path:"swap-indexes",body:t})}async multiSearch(t,e){return await this.httpRequest.post({path:"multi-search",body:t,extraRequestInit:e})}chat(t){return new lt(this.httpRequest,t)}async getChatWorkspaces(){return await this.httpRequest.get({path:"chats"})}async getWebhooks(){return await this.httpRequest.get({path:"webhooks"})}async getWebhook(t){return await this.httpRequest.get({path:`webhooks/${t}`})}async createWebhook(t){return await this.httpRequest.post({path:"webhooks",body:t})}async updateWebhook(t,e){return await this.httpRequest.patch({path:`webhooks/${t}`,body:e})}async deleteWebhook(t){await this.httpRequest.delete({path:`webhooks/${t}`})}async getNetwork(){return await this.httpRequest.get({path:"network"})}async updateNetwork(t){return await this.httpRequest.patch({path:"network",body:t})}async getKeys(t){const e=await this.httpRequest.get({path:"keys",params:t});return e.results=e.results.map(s=>({...s,createdAt:new Date(s.createdAt),updatedAt:new Date(s.updatedAt)})),e}async getKey(t){return await this.httpRequest.get({path:`keys/${t}`})}async createKey(t){return await this.httpRequest.post({path:"keys",body:t})}async updateKey(t,e){return await this.httpRequest.patch({path:`keys/${t}`,body:e})}async deleteKey(t){await this.httpRequest.delete({path:`keys/${t}`})}async health(){return await this.httpRequest.get({path:"health"})}async isHealthy(){try{const{status:t}=await this.health();return t==="available"}catch{return!1}}async getStats(){return await this.httpRequest.get({path:"stats"})}async getVersion(){return await this.httpRequest.get({path:"version"})}createDump(){return i(this,D).post({path:"dumps"})}createSnapshot(){return i(this,D).post({path:"snapshots"})}async getExperimentalFeatures(){return await this.httpRequest.get({path:"experimental-features"})}async updateExperimentalFeatures(t){return await this.httpRequest.patch({path:"experimental-features",body:t})}}O=new WeakMap,P=new WeakMap,D=new WeakMap;class pt{constructor(t){l(this,"client");l(this,"options");this.options={placeholder:"Search...",limit:10,perPage:10,fuzzy:!0,filters:"",sort:"",mockData:t.mockData!==!1,...t},console.log("🔧 SearchService构造函数配置:",{host:this.options.host,apiKey:this.options.apiKey?"***REDACTED***":"未提供",indexName:this.options.indexName,mockData:this.options.mockData,timestamp:new Date().toISOString()}),this.client=new _t({host:this.options.host,apiKey:this.options.apiKey}),console.log("✅ MeiliSearch客户端创建成功:",this.client)}async search(t,e=1){if(console.log("🔍 执行搜索:",{query:t,page:e,mockData:this.options.mockData,timestamp:new Date().toISOString()}),!t.trim())return console.log("📭 空查询，返回空结果"),{hits:[],query:"",processingTimeMs:0,limit:this.options.perPage||this.options.limit,offset:0,estimatedTotalHits:0};if(this.options.mockData)return console.log("🎭 使用模拟数据模式"),this.getMockSearchResults(t,e);try{console.log("🌐 连接到真实Meilisearch服务器:",{host:this.options.host,indexName:this.options.indexName,query:t,page:e,timestamp:new Date().toISOString()});const s=this.client.index(this.options.indexName);console.log("📋 获取索引对象:",this.options.indexName);const r={limit:this.options.perPage||this.options.limit,offset:(e-1)*(this.options.perPage||this.options.limit),matchingStrategy:this.options.fuzzy?"all":"last"};this.options.filters&&(r.filter=this.options.filters,console.log("🔍 添加过滤条件:",this.options.filters)),this.options.sort&&(r.sort=[this.options.sort],console.log("🔄 添加排序条件:",this.options.sort)),console.log("📤 发送搜索请求:",{query:t,searchParams:r,timestamp:new Date().toISOString()});const n=await s.search(t,r);return console.log("✅ 搜索成功:",{hits:n.hits.length,estimatedTotalHits:n.estimatedTotalHits,processingTimeMs:n.processingTimeMs,timestamp:new Date().toISOString()}),n}catch(s){throw console.error("❌ 搜索失败:",{error:s,message:s.message,stack:s.stack,query:t,host:this.options.host,indexName:this.options.indexName,timestamp:new Date().toISOString()}),s}}getMockSearchResults(t,e=1){let s=[];switch(this.options.indexName){case"books":s=[{id:1,title:"Getting Started with Meilisearch",author:"John Doe",body:"Learn how to set up and configure Meilisearch for your projects...",tags:["meilisearch","tutorial"],date:"2023-01-15"},{id:2,title:"Advanced Meilisearch Techniques",author:"Jane Smith",body:"Master advanced filtering, sorting, and optimization techniques...",tags:["meilisearch","advanced"],date:"2023-02-20"},{id:3,title:"Building Search UI with React",author:"Bob Johnson",body:"Create beautiful search interfaces using React and Meilisearch...",tags:["react","ui"],date:"2023-03-10"},{id:4,title:"Search Engine Optimization",author:"Alice Brown",body:"Optimize your search results for better performance...",tags:["seo","optimization"],date:"2023-04-05"},{id:5,title:"Meilisearch vs Elasticsearch",author:"Charlie Davis",body:"Compare Meilisearch and Elasticsearch for your use case...",tags:["comparison","elasticsearch"],date:"2023-05-12"}];break;case"posts":s=[{id:1,title:"Getting Started with Meilisearch",body:"Learn how to set up and configure Meilisearch...",tags:["meilisearch","tutorial"],date:"2023-01-15"},{id:2,title:"Building a Search Widget with React",body:"Create a beautiful and responsive search widget...",tags:["react","meilisearch","ui"],date:"2023-02-20"},{id:3,title:"Optimizing Search Performance",body:"Discover best practices for optimizing search performance...",tags:["performance","optimization"],date:"2023-03-10"},{id:4,title:"Advanced Filtering and Sorting",body:"Master advanced filtering and sorting capabilities...",tags:["advanced","filtering"],date:"2023-04-05"},{id:5,title:"Meilisearch vs Elasticsearch",body:"Compare Meilisearch and Elasticsearch...",tags:["comparison","elasticsearch"],date:"2023-05-12"}];break;default:s=[{id:1,title:"Sample Item 1",body:"This is the content of sample item 1...",tags:["sample","item"],date:"2023-01-15"},{id:2,title:"Sample Item 2",body:"This is the content of sample item 2...",tags:["sample","item"],date:"2023-02-20"},{id:3,title:"Sample Item 3",body:"This is the content of sample item 3...",tags:["sample","item"],date:"2023-03-10"}]}let r=s;if(t){const p=t.toLowerCase();r=s.filter(I=>I.title.toLowerCase().includes(p)||I.body&&I.body.toLowerCase().includes(p)||I.tags&&I.tags.some(H=>H.toLowerCase().includes(p)))}const n=this.options.perPage||this.options.limit,h=(e-1)*n;return{hits:r.slice(h,h+n),query:t,processingTimeMs:Math.floor(Math.random()*100),limit:n,offset:h,estimatedTotalHits:r.length}}debounce(t,e=300){let s=null;return(...r)=>(s&&clearTimeout(s),new Promise(n=>{typeof window<"u"?s=window.setTimeout(()=>{n(t(...r))},e):n(t(...r))}))}}const mt=`
  :root {
    /* Meilisearch Widget CSS Custom Properties - Microsoft Style */
    --msw-font-family: 'Segoe UI', Roboto, -apple-system, BlinkMacSystemFont, sans-serif;
    --msw-font-size: 16px;
    --msw-bg: #ffffff;
    --msw-text: #303030;
    --msw-text-muted: #808080;
    --msw-text-secondary: #656d76;
    --msw-accent: #0066ff;
    --msw-border: #e0e0e0;
    --msw-border-hover: #d0d0d0;
    --msw-hover-bg: #f5f5f5;
    --msw-selected-bg: #e8f0fe;
    --msw-border-radius: 24px;
    --msw-input-height: 40px;
    --msw-result-padding: 10px 16px;
    --msw-z-index: 1000;
    --msw-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    --msw-transition: all 0.15s ease-in-out;
    --msw-highlight-bg: #ffeb3b;
    --msw-highlight-text: #333333;
    --msw-microsoft-blue: #0067b8;
    --msw-microsoft-green: #107c10;
    --msw-microsoft-yellow: #ffb900;
    --msw-microsoft-red: #e81123;
  }
  
  .meili-search-widget {
    position: relative;
    width: 100%;
    max-width: 600px;
    font-family: var(--msw-font-family);
  }
  
  .meili-search-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    background-color: var(--msw-bg);
    border-radius: var(--msw-border-radius);
    transition: var(--msw-transition);
    box-shadow: none;
  }
  
  .meili-search-input-wrapper:hover {
    box-shadow: var(--msw-shadow);
  }
  
  .meili-search-input-wrapper:focus-within .meili-search-icon {
    color: var(--msw-text-secondary);
  }
  
  .meili-search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--msw-text-secondary);
    pointer-events: none;
    z-index: 2;
    transition: var(--msw-transition);
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
  }
  
  .meili-search-input {
    width: 100%;
    height: var(--msw-input-height);
    padding: 0 20px 0 40px;
    border: 1px solid var(--msw-border);
    border-radius: var(--msw-border-radius);
    font-size: var(--msw-font-size);
    font-family: var(--msw-font-family);
    color: var(--msw-text);
    background-color: var(--msw-bg);
    outline: none;
    transition: var(--msw-transition);
    box-shadow: none;
    box-sizing: border-box;
    line-height: var(--msw-input-height);
  }
  
  .meili-search-input:hover {
    border-color: var(--msw-border-hover);
    box-shadow: var(--msw-shadow);
  }
  
  .meili-search-input:focus {
    border-color: var(--msw-accent);
    box-shadow: 0 0 0 2px rgba(0, 102, 255, 0.1);
    outline: none;
    background-color: var(--msw-bg);
  }
  
  .meili-search-results {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    background: var(--msw-bg);
    border: 1px solid var(--msw-border);
    border-radius: var(--msw-border-radius);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    max-height: 400px;
    overflow-y: auto;
    z-index: var(--msw-z-index);
    box-sizing: border-box;
    backdrop-filter: blur(10px);
  }
  
  .meili-search-result-item {
    padding: var(--msw-result-padding);
    cursor: pointer;
    border-bottom: 1px solid var(--msw-border);
    transition: background-color 0.15s ease;
    box-sizing: border-box;
  }
  
  .meili-search-result-item:last-child {
    border-bottom: none;
  }
  
  .meili-search-result-item:hover,
  .meili-search-result-item.selected {
    background-color: var(--msw-hover-bg);
  }
  
  .meili-search-result-item.selected {
    background-color: var(--msw-selected-bg);
  }
  
  .meili-search-no-results,
  .meili-search-loading {
    padding: 24px;
    text-align: center;
    color: var(--msw-text-secondary);
    font-size: 14px;
  }
  
  /* Result Title */
  .meili-search-result-title {
    font-weight: 600;
    margin-bottom: 4px;
    font-size: var(--msw-font-size);
    color: var(--msw-text);
  }
  
  /* Result Snippet */
  .meili-search-result-snippet {
    color: var(--msw-text-muted);
    font-size: calc(var(--msw-font-size) - 1px);
    line-height: 1.4;
  }
  
  /* Responsive design */
  @media (max-width: 768px) {
    :root {
      --msw-font-size: 13px;
      --msw-input-height: 36px;
      --msw-result-padding: 10px 14px;
      --msw-border-radius: 6px;
    }
    
    .meili-search-widget {
      max-width: 100%;
    }
    
    .meili-search-input {
      padding: 10px 36px 10px 32px;
      font-size: var(--msw-font-size);
    }
    
    .meili-search-icon {
      left: 12px;
    }
    
    .meili-search-result-item {
      padding: var(--msw-result-padding);
    }
    
    .meili-search-results {
      max-height: 300px;
    }
  }
  
  /* Dark mode support */
  @media (prefers-color-scheme: dark) {
    :root {
      --msw-bg: #1a1a1a;
      --msw-text: #ffffff;
      --msw-text-muted: #cccccc;
      --msw-text-secondary: #999999;
      --msw-accent: #3399ff;
      --msw-border: #333333;
      --msw-border-hover: #444444;
      --msw-hover-bg: #2d2d2d;
      --msw-selected-bg: #1e3a8a;
      --msw-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      --msw-highlight-bg: #fbbf24;
      --msw-highlight-text: #1a1a1a;
    }
    
    .meili-search-input-wrapper {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    }
    
    .meili-search-input:focus {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    }
    
    .meili-search-result-item {
      border-bottom-color: var(--msw-border);
    }
  }
  
  /* Highlighted Text */
  .meili-search-result-title mark,
  .meili-search-result-snippet mark {
    background-color: var(--msw-highlight-bg);
    color: var(--msw-highlight-text);
    padding: 0 2px;
    border-radius: 2px;
  }
  
  /* Scrollbar Styling */
  .meili-search-results::-webkit-scrollbar {
    width: 6px;
  }
  
  .meili-search-results::-webkit-scrollbar-track {
    background: var(--msw-bg);
    border-radius: var(--msw-border-radius);
  }
  
  .meili-search-results::-webkit-scrollbar-thumb {
    background: var(--msw-border);
    border-radius: var(--msw-border-radius);
  }
  
  .meili-search-results::-webkit-scrollbar-thumb:hover {
    background: var(--msw-border-hover);
  }
`,gt=(o="meili-search-widget-styles")=>{if(!document.getElementById(o)){const t=document.createElement("style");t.id=o,t.textContent=mt,document.head.appendChild(t)}};class Z{constructor(t,e){l(this,"container");l(this,"options");l(this,"searchService");l(this,"input");l(this,"resultsContainer");l(this,"searchTimeout",null);this.container=typeof t=="string"?document.querySelector(t):t,this.options=e,this.searchService=new pt(this.options),this.init()}init(){this.render(),this.bindEvents()}render(){this.container.innerHTML=`
      <div class="meili-search-widget">
        <input 
          type="text" 
          class="meili-search-input" 
          placeholder="${this.options.placeholder||"Search..."}"
        />
        <div class="meili-search-results"></div>
      </div>
    `,this.input=this.container.querySelector(".meili-search-input"),this.resultsContainer=this.container.querySelector(".meili-search-results"),gt()}bindEvents(){this.input.addEventListener("input",t=>{const e=t.target;this.debounceSearch(e.value)}),document.addEventListener("click",t=>{this.container.contains(t.target)||this.clearResults()})}debounceSearch(t){this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=window.setTimeout(async()=>{await this.search(t)},300)}async search(t){if(!t.trim()){this.clearResults();return}try{this.showLoading();const e=await this.searchService.search(t);this.renderResults(e.hits)}catch(e){console.error("Search error:",e),this.renderError("An error occurred during search")}}showLoading(){this.resultsContainer.innerHTML='<div class="meili-search-loading">Loading...</div>'}renderResults(t){if(t.length===0){this.resultsContainer.innerHTML='<div class="meili-search-no-results">No results found</div>';return}this.resultsContainer.innerHTML=t.map(e=>`<div class="meili-search-result-item">${e.title||e.name||JSON.stringify(e).substring(0,50)}</div>`).join("")}renderError(t){this.resultsContainer.innerHTML=`<div class="meili-search-no-results">${t}</div>`}clearResults(){this.resultsContainer.innerHTML=""}destroy(){this.searchTimeout&&clearTimeout(this.searchTimeout),this.container.innerHTML=""}}typeof window<"u"&&(window.MeiliSearchWidget=Z),d.MeiliSearchWidget=Z,Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});
