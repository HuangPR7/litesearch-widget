var et = Object.defineProperty;
var st = (a, t, e) => t in a ? et(a, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : a[t] = e;
var d = (a, t, e) => (st(a, typeof t != "symbol" ? t + "" : t, e), e), F = (a, t, e) => {
  if (!t.has(a))
    throw TypeError("Cannot " + e);
};
var i = (a, t, e) => (F(a, t, "read from private field"), e ? e.call(a) : t.get(a)), l = (a, t, e) => {
  if (t.has(a))
    throw TypeError("Cannot add the same private member more than once");
  t instanceof WeakSet ? t.add(a) : t.set(a, e);
}, _ = (a, t, e, s) => (F(a, t, "write to private field"), s ? s.call(a, e) : t.set(a, e), e);
var m = (a, t, e) => (F(a, t, "access private method"), e);
const it = {
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#index_creation_failed */
  INDEX_CREATION_FAILED: "index_creation_failed",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_index_uid */
  MISSING_INDEX_UID: "missing_index_uid",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#index_already_exists */
  INDEX_ALREADY_EXISTS: "index_already_exists",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#index_not_found */
  INDEX_NOT_FOUND: "index_not_found",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_index_uid */
  INVALID_INDEX_UID: "invalid_index_uid",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#index_not_accessible */
  INDEX_NOT_ACCESSIBLE: "index_not_accessible",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_index_offset */
  INVALID_INDEX_OFFSET: "invalid_index_offset",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_index_limit */
  INVALID_INDEX_LIMIT: "invalid_index_limit",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_state */
  INVALID_STATE: "invalid_state",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#primary_key_inference_failed */
  PRIMARY_KEY_INFERENCE_FAILED: "primary_key_inference_failed",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#index_primary_key_already_exists */
  INDEX_PRIMARY_KEY_ALREADY_EXISTS: "index_primary_key_already_exists",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_index_primary_key */
  INVALID_INDEX_PRIMARY_KEY: "invalid_index_primary_key",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#max_fields_limit_exceeded */
  DOCUMENTS_FIELDS_LIMIT_REACHED: "document_fields_limit_reached",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_document_id */
  MISSING_DOCUMENT_ID: "missing_document_id",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_document_id */
  INVALID_DOCUMENT_ID: "invalid_document_id",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_content_type */
  INVALID_CONTENT_TYPE: "invalid_content_type",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_content_type */
  MISSING_CONTENT_TYPE: "missing_content_type",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_document_fields */
  INVALID_DOCUMENT_FIELDS: "invalid_document_fields",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_document_limit */
  INVALID_DOCUMENT_LIMIT: "invalid_document_limit",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_document_offset */
  INVALID_DOCUMENT_OFFSET: "invalid_document_offset",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_document_filter */
  INVALID_DOCUMENT_FILTER: "invalid_document_filter",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_document_filter */
  MISSING_DOCUMENT_FILTER: "missing_document_filter",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_document_vectors_field */
  INVALID_DOCUMENT_VECTORS_FIELD: "invalid_document_vectors_field",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#payload_too_large */
  PAYLOAD_TOO_LARGE: "payload_too_large",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_payload */
  MISSING_PAYLOAD: "missing_payload",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#malformed_payload */
  MALFORMED_PAYLOAD: "malformed_payload",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#no_space_left_on_device */
  NO_SPACE_LEFT_ON_DEVICE: "no_space_left_on_device",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_store_file */
  INVALID_STORE_FILE: "invalid_store_file",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_ranking_rules */
  INVALID_RANKING_RULES: "missing_document_id",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_request */
  INVALID_REQUEST: "invalid_request",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_document_geo_field */
  INVALID_DOCUMENT_GEO_FIELD: "invalid_document_geo_field",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_q */
  INVALID_SEARCH_Q: "invalid_search_q",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_offset */
  INVALID_SEARCH_OFFSET: "invalid_search_offset",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_limit */
  INVALID_SEARCH_LIMIT: "invalid_search_limit",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_page */
  INVALID_SEARCH_PAGE: "invalid_search_page",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_hits_per_page */
  INVALID_SEARCH_HITS_PER_PAGE: "invalid_search_hits_per_page",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_attributes_to_retrieve */
  INVALID_SEARCH_ATTRIBUTES_TO_RETRIEVE: "invalid_search_attributes_to_retrieve",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_attributes_to_crop */
  INVALID_SEARCH_ATTRIBUTES_TO_CROP: "invalid_search_attributes_to_crop",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_crop_length */
  INVALID_SEARCH_CROP_LENGTH: "invalid_search_crop_length",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_attributes_to_highlight */
  INVALID_SEARCH_ATTRIBUTES_TO_HIGHLIGHT: "invalid_search_attributes_to_highlight",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_show_matches_position */
  INVALID_SEARCH_SHOW_MATCHES_POSITION: "invalid_search_show_matches_position",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_filter */
  INVALID_SEARCH_FILTER: "invalid_search_filter",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_sort */
  INVALID_SEARCH_SORT: "invalid_search_sort",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_facets */
  INVALID_SEARCH_FACETS: "invalid_search_facets",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_highlight_pre_tag */
  INVALID_SEARCH_HIGHLIGHT_PRE_TAG: "invalid_search_highlight_pre_tag",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_highlight_post_tag */
  INVALID_SEARCH_HIGHLIGHT_POST_TAG: "invalid_search_highlight_post_tag",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_crop_marker */
  INVALID_SEARCH_CROP_MARKER: "invalid_search_crop_marker",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_matching_strategy */
  INVALID_SEARCH_MATCHING_STRATEGY: "invalid_search_matching_strategy",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_vector */
  INVALID_SEARCH_VECTOR: "invalid_search_vector",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_attributes_to_search_on */
  INVALID_SEARCH_ATTRIBUTES_TO_SEARCH_ON: "invalid_search_attributes_to_search_on",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#bad_request */
  BAD_REQUEST: "bad_request",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#document_not_found */
  DOCUMENT_NOT_FOUND: "document_not_found",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#internal */
  INTERNAL: "internal",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_api_key */
  INVALID_API_KEY: "invalid_api_key",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_api_key_description */
  INVALID_API_KEY_DESCRIPTION: "invalid_api_key_description",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_api_key_actions */
  INVALID_API_KEY_ACTIONS: "invalid_api_key_actions",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_api_key_indexes */
  INVALID_API_KEY_INDEXES: "invalid_api_key_indexes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_api_key_expires_at */
  INVALID_API_KEY_EXPIRES_AT: "invalid_api_key_expires_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#api_key_not_found */
  API_KEY_NOT_FOUND: "api_key_not_found",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_api_key_uid */
  IMMUTABLE_API_KEY_UID: "immutable_api_key_uid",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_api_key_actions */
  IMMUTABLE_API_KEY_ACTIONS: "immutable_api_key_actions",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_api_key_indexes */
  IMMUTABLE_API_KEY_INDEXES: "immutable_api_key_indexes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_api_key_expires_at */
  IMMUTABLE_API_KEY_EXPIRES_AT: "immutable_api_key_expires_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_api_key_created_at */
  IMMUTABLE_API_KEY_CREATED_AT: "immutable_api_key_created_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_api_key_updated_at */
  IMMUTABLE_API_KEY_UPDATED_AT: "immutable_api_key_updated_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_authorization_header */
  MISSING_AUTHORIZATION_HEADER: "missing_authorization_header",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#unretrievable_document */
  UNRETRIEVABLE_DOCUMENT: "unretrievable_document",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#database_size_limit_reached */
  MAX_DATABASE_SIZE_LIMIT_REACHED: "database_size_limit_reached",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#task_not_found */
  TASK_NOT_FOUND: "task_not_found",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#dump_process_failed */
  DUMP_PROCESS_FAILED: "dump_process_failed",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#dump_not_found */
  DUMP_NOT_FOUND: "dump_not_found",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_swap_duplicate_index_found */
  INVALID_SWAP_DUPLICATE_INDEX_FOUND: "invalid_swap_duplicate_index_found",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_swap_indexes */
  INVALID_SWAP_INDEXES: "invalid_swap_indexes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_swap_indexes */
  MISSING_SWAP_INDEXES: "missing_swap_indexes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_master_key */
  MISSING_MASTER_KEY: "missing_master_key",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_types */
  INVALID_TASK_TYPES: "invalid_task_types",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_uids */
  INVALID_TASK_UIDS: "invalid_task_uids",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_statuses */
  INVALID_TASK_STATUSES: "invalid_task_statuses",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_limit */
  INVALID_TASK_LIMIT: "invalid_task_limit",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_from */
  INVALID_TASK_FROM: "invalid_task_from",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_canceled_by */
  INVALID_TASK_CANCELED_BY: "invalid_task_canceled_by",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_task_filters */
  MISSING_TASK_FILTERS: "missing_task_filters",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#too_many_open_files */
  TOO_MANY_OPEN_FILES: "too_many_open_files",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#io_error */
  IO_ERROR: "io_error",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_index_uids */
  INVALID_TASK_INDEX_UIDS: "invalid_task_index_uids",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_index_uid */
  IMMUTABLE_INDEX_UID: "immutable_index_uid",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_index_created_at */
  IMMUTABLE_INDEX_CREATED_AT: "immutable_index_created_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#immutable_index_updated_at */
  IMMUTABLE_INDEX_UPDATED_AT: "immutable_index_updated_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_displayed_attributes */
  INVALID_SETTINGS_DISPLAYED_ATTRIBUTES: "invalid_settings_displayed_attributes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_searchable_attributes */
  INVALID_SETTINGS_SEARCHABLE_ATTRIBUTES: "invalid_settings_searchable_attributes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_filterable_attributes */
  INVALID_SETTINGS_FILTERABLE_ATTRIBUTES: "invalid_settings_filterable_attributes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_sortable_attributes */
  INVALID_SETTINGS_SORTABLE_ATTRIBUTES: "invalid_settings_sortable_attributes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_ranking_rules */
  INVALID_SETTINGS_RANKING_RULES: "invalid_settings_ranking_rules",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_stop_words */
  INVALID_SETTINGS_STOP_WORDS: "invalid_settings_stop_words",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_synonyms */
  INVALID_SETTINGS_SYNONYMS: "invalid_settings_synonyms",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_distinct_attribute */
  INVALID_SETTINGS_DISTINCT_ATTRIBUTE: "invalid_settings_distinct_attribute",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_typo_tolerance */
  INVALID_SETTINGS_TYPO_TOLERANCE: "invalid_settings_typo_tolerance",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_faceting */
  INVALID_SETTINGS_FACETING: "invalid_settings_faceting",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_pagination */
  INVALID_SETTINGS_PAGINATION: "invalid_settings_pagination",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_search_cutoff_ms */
  INVALID_SETTINGS_SEARCH_CUTOFF_MS: "invalid_settings_search_cutoff_ms",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_settings_search_cutoff_ms */
  INVALID_SETTINGS_LOCALIZED_ATTRIBUTES: "invalid_settings_localized_attributes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_before_enqueued_at */
  INVALID_TASK_BEFORE_ENQUEUED_AT: "invalid_task_before_enqueued_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_after_enqueued_at */
  INVALID_TASK_AFTER_ENQUEUED_AT: "invalid_task_after_enqueued_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_before_started_at */
  INVALID_TASK_BEFORE_STARTED_AT: "invalid_task_before_started_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_after_started_at */
  INVALID_TASK_AFTER_STARTED_AT: "invalid_task_after_started_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_before_finished_at */
  INVALID_TASK_BEFORE_FINISHED_AT: "invalid_task_before_finished_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_task_after_finished_at */
  INVALID_TASK_AFTER_FINISHED_AT: "invalid_task_after_finished_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_api_key_actions */
  MISSING_API_KEY_ACTIONS: "missing_api_key_actions",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_api_key_indexes */
  MISSING_API_KEY_INDEXES: "missing_api_key_indexes",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_api_key_expires_at */
  MISSING_API_KEY_EXPIRES_AT: "missing_api_key_expires_at",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_api_key_limit */
  INVALID_API_KEY_LIMIT: "invalid_api_key_limit",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_api_key_offset */
  INVALID_API_KEY_OFFSET: "invalid_api_key_offset",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_facet_search_facet_name */
  INVALID_FACET_SEARCH_FACET_NAME: "invalid_facet_search_facet_name",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#missing_facet_search_facet_name */
  MISSING_FACET_SEARCH_FACET_NAME: "missing_facet_search_facet_name",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_facet_search_facet_query */
  INVALID_FACET_SEARCH_FACET_QUERY: "invalid_facet_search_facet_query",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_search_ranking_score_threshold */
  INVALID_SEARCH_RANKING_SCORE_THRESHOLD: "invalid_search_ranking_score_threshold",
  /** @see https://www.meilisearch.com/docs/reference/errors/error_codes#invalid_similar_ranking_score_threshold */
  INVALID_SIMILAR_RANKING_SCORE_THRESHOLD: "invalid_similar_ranking_score_threshold"
};
class S extends Error {
  constructor() {
    super(...arguments);
    d(this, "name", "MeiliSearchError");
  }
}
class z extends S {
  constructor(e, s) {
    super(
      (s == null ? void 0 : s.message) ?? `${e.status}: ${e.statusText}`
    );
    d(this, "name", "MeiliSearchApiError");
    d(this, "cause");
    d(this, "response");
    this.response = e, s !== void 0 && (this.cause = s);
  }
}
class X extends S {
  constructor(e, s) {
    super(`Request to ${e} has failed`, { cause: s });
    d(this, "name", "MeiliSearchRequestError");
  }
}
class W extends S {
  constructor(e, s) {
    super(`request timed out after ${e}ms`);
    d(this, "name", "MeiliSearchRequestTimeOutError");
    d(this, "cause");
    this.cause = { timeout: e, requestInit: s };
  }
}
class at extends S {
  constructor(e, s) {
    super(
      `timeout of ${s}ms has exceeded on task ${e} when waiting for it to be resolved.`
    );
    d(this, "name", "MeiliSearchTaskTimeOutError");
    d(this, "cause");
    this.cause = { taskUid: e, timeout: s };
  }
}
const rt = "0.54.0", nt = {
  version: rt
};
function ot(a) {
  return a.startsWith("https://") || a.startsWith("http://") ? a : `http://${a}`;
}
function ht(a) {
  return a.endsWith("/") || (a += "/"), a;
}
function dt(a, t) {
  for (const [e, s] of Object.entries(t))
    s != null && a.set(
      e,
      Array.isArray(s) ? s.join() : s instanceof Date ? s.toISOString() : String(s)
    );
}
function ct(a, t) {
  const e = "X-Meilisearch-Client", s = `Meilisearch JavaScript (v${nt.version})`, n = "Content-Type", o = "Authorization", h = new Headers(t);
  if (a.apiKey && !h.has(o) && h.set(o, `Bearer ${a.apiKey}`), h.has(n) || h.set(n, "application/json"), a.clientAgents !== void 0) {
    const c = a.clientAgents.concat(s);
    h.set(e, c.join(" ; "));
  } else
    h.set(e, s);
  return h;
}
const O = Symbol("<timeout>");
function j(a, t) {
  const { signal: e } = a, s = new AbortController();
  if (e != null) {
    let n = null;
    if (e.aborted)
      s.abort(e.reason);
    else {
      const o = () => s.abort(e.reason);
      e.addEventListener("abort", o, { once: !0 }), n = () => e.removeEventListener("abort", o), s.signal.addEventListener("abort", n, { once: !0 });
    }
    return () => {
      if (e.aborted)
        return;
      const o = setTimeout(() => s.abort(O), t), h = () => {
        clearTimeout(o), n !== null && s.signal.removeEventListener("abort", n);
      };
      return e.addEventListener("abort", h, { once: !0 }), () => {
        e.removeEventListener("abort", h), h();
      };
    };
  }
  return a.signal = s.signal, () => {
    const n = setTimeout(() => s.abort(O), t);
    return () => clearTimeout(n);
  };
}
var R, E, I, g, P, J, N, U, b, x, q, Z;
class H {
  constructor(t) {
    /**
     * Combines provided extra {@link RequestInit} headers, provided content type
     * and class instance RequestInit headers, prioritizing them in this order.
     *
     * @returns A new Headers object or the main headers of this class if no
     *   headers are provided
     */
    l(this, P);
    /**
     * Prepares common request parameters (URL and RequestInit).
     *
     * @returns Object containing the prepared URL and RequestInit
     */
    l(this, N);
    /**
     * Sends a request with {@link fetch} or a custom HTTP client, combining
     * parameters and class properties.
     *
     * @returns A promise containing the response
     */
    l(this, b);
    /**
     * Sends a request that returns a ReadableStream for streaming responses.
     *
     * @returns A promise containing the response stream
     */
    l(this, q);
    l(this, R, void 0);
    l(this, E, void 0);
    l(this, I, void 0);
    l(this, g, void 0);
    var s;
    const e = ht(ot(t.host));
    try {
      _(this, R, new URL(e));
    } catch (n) {
      throw new S("The provided host is not valid", {
        cause: n
      });
    }
    _(this, E, {
      ...t.requestInit,
      headers: ct(t, (s = t.requestInit) == null ? void 0 : s.headers)
    }), _(this, I, t.httpClient), _(this, g, t.timeout);
  }
  /** Request with GET. */
  get(t) {
    return m(this, b, x).call(this, t);
  }
  /** Request with POST. */
  post(t) {
    return m(this, b, x).call(this, { ...t, method: "POST" });
  }
  /** Request with PUT. */
  put(t) {
    return m(this, b, x).call(this, { ...t, method: "PUT" });
  }
  /** Request with PATCH. */
  patch(t) {
    return m(this, b, x).call(this, { ...t, method: "PATCH" });
  }
  /** Request with DELETE. */
  delete(t) {
    return m(this, b, x).call(this, { ...t, method: "DELETE" });
  }
  /** Request with POST that returns a stream. */
  postStream(t) {
    return m(this, q, Z).call(this, { ...t, method: "POST" });
  }
}
R = new WeakMap(), E = new WeakMap(), I = new WeakMap(), g = new WeakMap(), P = new WeakSet(), J = function(t, e) {
  if (t === void 0 && e === void 0)
    return i(this, E).headers;
  const s = new Headers(t);
  e !== void 0 && !s.has("Content-Type") && s.set("Content-Type", e);
  for (const [n, o] of i(this, E).headers)
    s.has(n) || s.set(n, o);
  return s;
}, N = new WeakSet(), U = function({
  path: t,
  method: e,
  params: s,
  contentType: n,
  body: o,
  extraRequestInit: h
}) {
  const c = new URL(t, i(this, R));
  s !== void 0 && dt(c.searchParams, s);
  const u = {
    method: e,
    body: n === void 0 || typeof o != "string" ? JSON.stringify(o) : o,
    ...h,
    ...i(this, E),
    headers: m(this, P, J).call(this, h == null ? void 0 : h.headers, n)
  };
  return { url: c, init: u };
}, b = new WeakSet(), x = async function(t) {
  const { url: e, init: s } = m(this, N, U).call(this, t), n = i(this, g) !== void 0 ? j(s, i(this, g)) : null, o = n == null ? void 0 : n();
  let h, c;
  try {
    if (i(this, I) !== void 0)
      return await i(this, I).call(this, e, s);
    h = await fetch(e, s), c = await h.text();
  } catch (p) {
    throw new X(
      e.toString(),
      Object.is(p, O) ? new W(i(this, g), s) : p
    );
  } finally {
    o == null || o();
  }
  const u = c === "" ? void 0 : JSON.parse(c);
  if (!h.ok)
    throw new z(
      h,
      u
    );
  return u;
}, q = new WeakSet(), Z = async function(t) {
  const { url: e, init: s } = m(this, N, U).call(this, t), n = i(this, g) !== void 0 ? j(s, i(this, g)) : null, o = n == null ? void 0 : n();
  let h;
  try {
    if (i(this, I) !== void 0) {
      const c = await i(this, I).call(this, e, s);
      if (!(c instanceof ReadableStream))
        throw new S(
          "Custom HTTP client must return a ReadableStream for streaming requests"
        );
      return c;
    }
    h = await fetch(e, s);
  } catch (c) {
    throw new X(
      e.toString(),
      Object.is(c, O) ? new W(i(this, g), s) : c
    );
  } finally {
    o == null || o();
  }
  if (!h.ok) {
    const c = await h.text(), u = c === "" ? void 0 : JSON.parse(c);
    throw new z(h, u);
  }
  if (!h.body)
    throw new S(
      "Response body is null - server did not return a readable stream"
    );
  return h.body;
};
const Q = Symbol("<task timeout>");
function tt(a) {
  return function(t) {
    return Object.defineProperty(
      t,
      "waitTask",
      {
        async value(e) {
          return await a.waitForTask(
            await t,
            e
          );
        }
      }
    );
  };
}
const ut = (a) => typeof a == "number" ? a : a.taskUid;
var w, L, k, D;
class K {
  constructor(t, e) {
    l(this, w, void 0);
    l(this, L, void 0);
    l(this, k, void 0);
    l(this, D, void 0);
    _(this, w, t), _(this, L, (e == null ? void 0 : e.timeout) ?? 5e3), _(this, k, (e == null ? void 0 : e.interval) ?? 50), _(this, D, tt(this));
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#get-one-task} */
  async getTask(t, e) {
    return await i(this, w).get({
      path: `tasks/${t}`,
      extraRequestInit: e
    });
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#get-tasks} */
  async getTasks(t) {
    return await i(this, w).get({ path: "tasks", params: t });
  }
  /**
   * Wait for an enqueued task to be processed. This is done through polling
   * with {@link TaskClient.getTask}.
   *
   * @remarks
   * If an {@link EnqueuedTask} needs to be awaited instantly, it is recommended
   * to instead use {@link EnqueuedTaskPromise.waitTask}, which is available on
   * any method that returns an {@link EnqueuedTaskPromise}.
   */
  async waitForTask(t, e) {
    const s = ut(t), n = (e == null ? void 0 : e.timeout) ?? i(this, L), o = (e == null ? void 0 : e.interval) ?? i(this, k), h = n > 0 ? new AbortController() : null, c = h !== null ? setTimeout(() => void h.abort(Q), n) : void 0;
    try {
      for (; ; ) {
        const u = await this.getTask(s, { signal: h == null ? void 0 : h.signal });
        if (u.status !== "enqueued" && u.status !== "processing")
          return clearTimeout(c), u;
        o > 0 && await new Promise((p) => setTimeout(p, o));
      }
    } catch (u) {
      throw Object.is(u.cause, Q) ? new at(s, n) : u;
    }
  }
  /**
   * Lazily wait for multiple enqueued tasks to be processed.
   *
   * @remarks
   * In this case {@link WaitOptions.timeout} is the maximum time to wait for any
   * one task, not for all of the tasks to complete.
   */
  async *waitForTasksIter(t, e) {
    for await (const s of t)
      yield await this.waitForTask(s, e);
  }
  /** Wait for multiple enqueued tasks to be processed. */
  async waitForTasks(...t) {
    const e = [];
    for await (const s of this.waitForTasksIter(...t))
      e.push(s);
    return e;
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#cancel-tasks} */
  cancelTasks(t) {
    return i(this, D).call(this, i(this, w).post({ path: "tasks/cancel", params: t }));
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#delete-tasks} */
  deleteTasks(t) {
    return i(this, D).call(this, i(this, w).delete({ path: "tasks", params: t }));
  }
}
w = new WeakMap(), L = new WeakMap(), k = new WeakMap(), D = new WeakMap();
function G(a, t) {
  const e = tt(t);
  return {
    post: (...s) => e(a.post(...s)),
    put: (...s) => e(a.put(...s)),
    patch: (...s) => e(a.patch(...s)),
    delete: (...s) => e(a.delete(...s))
  };
}
var r;
class A {
  /**
   * @param config - Request configuration options
   * @param uid - UID of the index
   * @param primaryKey - Primary Key of the index
   */
  constructor(t, e, s) {
    d(this, "uid");
    d(this, "primaryKey");
    d(this, "createdAt");
    d(this, "updatedAt");
    d(this, "httpRequest");
    d(this, "tasks");
    l(this, r, void 0);
    this.uid = e, this.primaryKey = s, this.httpRequest = new H(t), this.tasks = new K(this.httpRequest, t.defaultWaitOptions), _(this, r, G(
      this.httpRequest,
      this.tasks
    ));
  }
  ///
  /// SEARCH
  ///
  /**
   * Search for documents into an index
   *
   * @param query - Query string
   * @param options - Search options
   * @param config - Additional request configuration options
   * @returns Promise containing the search response
   */
  async search(t, e, s) {
    return await this.httpRequest.post({
      path: `indexes/${this.uid}/search`,
      body: { q: t, ...e },
      extraRequestInit: s
    });
  }
  /**
   * Search for documents into an index using the GET method
   *
   * @param query - Query string
   * @param options - Search options
   * @param config - Additional request configuration options
   * @returns Promise containing the search response
   */
  async searchGet(t, e, s) {
    var h, c, u, p, $, Y, B;
    const o = {
      q: t,
      ...e,
      filter: ((V) => {
        if (typeof V == "string")
          return V;
        if (Array.isArray(V))
          throw new S(
            "The filter query parameter should be in string format when using searchGet"
          );
      })(e == null ? void 0 : e.filter),
      sort: (h = e == null ? void 0 : e.sort) == null ? void 0 : h.join(","),
      facets: (c = e == null ? void 0 : e.facets) == null ? void 0 : c.join(","),
      attributesToRetrieve: (u = e == null ? void 0 : e.attributesToRetrieve) == null ? void 0 : u.join(","),
      attributesToCrop: (p = e == null ? void 0 : e.attributesToCrop) == null ? void 0 : p.join(","),
      attributesToHighlight: ($ = e == null ? void 0 : e.attributesToHighlight) == null ? void 0 : $.join(","),
      vector: (Y = e == null ? void 0 : e.vector) == null ? void 0 : Y.join(","),
      attributesToSearchOn: (B = e == null ? void 0 : e.attributesToSearchOn) == null ? void 0 : B.join(",")
    };
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/search`,
      params: o,
      extraRequestInit: s
    });
  }
  /**
   * Search for facet values
   *
   * @param params - Parameters used to search on the facets
   * @param config - Additional request configuration options
   * @returns Promise containing the search response
   */
  async searchForFacetValues(t, e) {
    return await this.httpRequest.post({
      path: `indexes/${this.uid}/facet-search`,
      body: t,
      extraRequestInit: e
    });
  }
  /**
   * Search for similar documents
   *
   * @param params - Parameters used to search for similar documents
   * @returns Promise containing the search response
   */
  async searchSimilarDocuments(t) {
    return await this.httpRequest.post({
      path: `indexes/${this.uid}/similar`,
      body: t
    });
  }
  ///
  /// INDEX
  ///
  /**
   * Get index information.
   *
   * @returns Promise containing index information
   */
  async getRawInfo() {
    const t = await this.httpRequest.get({
      path: `indexes/${this.uid}`
    });
    return this.primaryKey = t.primaryKey, this.updatedAt = new Date(t.updatedAt), this.createdAt = new Date(t.createdAt), t;
  }
  /**
   * Fetch and update Index information.
   *
   * @returns Promise to the current Index object with updated information
   */
  async fetchInfo() {
    return await this.getRawInfo(), this;
  }
  /**
   * Get Primary Key.
   *
   * @returns Promise containing the Primary Key of the index
   */
  async fetchPrimaryKey() {
    return this.primaryKey = (await this.getRawInfo()).primaryKey, this.primaryKey;
  }
  /**
   * Create an index.
   *
   * @param uid - Unique identifier of the Index
   * @param options - Index options
   * @param config - Request configuration options
   * @returns Newly created Index object
   */
  static create(t, e = {}, s) {
    const n = new H(s);
    return G(
      n,
      new K(n)
    ).post({
      path: "indexes",
      body: { ...e, uid: t }
    });
  }
  /**
   * Update an index.
   *
   * @param data - Data to update
   * @returns Promise to the current Index object with updated information
   */
  update(t) {
    return i(this, r).patch({
      path: `indexes/${this.uid}`,
      body: t
    });
  }
  /**
   * Delete an index.
   *
   * @returns Promise which resolves when index is deleted successfully
   */
  delete() {
    return i(this, r).delete({
      path: `indexes/${this.uid}`
    });
  }
  ///
  /// STATS
  ///
  /**
   * Get stats of an index
   *
   * @returns Promise containing object with stats of the index
   */
  async getStats() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/stats`
    });
  }
  ///
  /// DOCUMENTS
  ///
  /**
   * Get documents of an index.
   *
   * @param params - Parameters to browse the documents. Parameters can contain
   *   the `filter` field only available in Meilisearch v1.2 and newer
   * @returns Promise containing the returned documents
   */
  async getDocuments(t) {
    const e = `indexes/${this.uid}/documents`;
    return (t == null ? void 0 : t.filter) !== void 0 ? (
      // In case `filter` is provided, use `POST /documents/fetch`
      await this.httpRequest.post({
        path: `${e}/fetch`,
        body: t
      })
    ) : (
      // Else use `GET /documents` method
      await this.httpRequest.get({
        path: e,
        params: t
      })
    );
  }
  /**
   * Get one document
   *
   * @param documentId - Document ID
   * @param parameters - Parameters applied on a document
   * @returns Promise containing Document response
   */
  async getDocument(t, e) {
    const s = Array.isArray(e == null ? void 0 : e.fields) ? e.fields.join() : void 0;
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/documents/${t}`,
      params: { ...e, fields: s }
    });
  }
  /**
   * Add or replace multiples documents to an index
   *
   * @param documents - Array of Document objects to add/replace
   * @param options - Options on document addition
   * @returns Promise containing an EnqueuedTask
   */
  addDocuments(t, e) {
    return i(this, r).post({
      path: `indexes/${this.uid}/documents`,
      params: e,
      body: t
    });
  }
  /**
   * Add or replace multiples documents in a string format to an index. It only
   * supports csv, ndjson and json formats.
   *
   * @param documents - Documents provided in a string to add/replace
   * @param contentType - Content type of your document:
   *   'text/csv'|'application/x-ndjson'|'application/json'
   * @param options - Options on document addition
   * @returns Promise containing an EnqueuedTask
   */
  addDocumentsFromString(t, e, s) {
    return i(this, r).post({
      path: `indexes/${this.uid}/documents`,
      body: t,
      params: s,
      contentType: e
    });
  }
  /**
   * Add or replace multiples documents to an index in batches
   *
   * @param documents - Array of Document objects to add/replace
   * @param batchSize - Size of the batch
   * @param options - Options on document addition
   * @returns Promise containing array of enqueued task objects for each batch
   */
  addDocumentsInBatches(t, e = 1e3, s) {
    const n = [];
    for (let o = 0; o < t.length; o += e)
      n.push(
        this.addDocuments(t.slice(o, o + e), s)
      );
    return n;
  }
  /**
   * Add or update multiples documents to an index
   *
   * @param documents - Array of Document objects to add/update
   * @param options - Options on document update
   * @returns Promise containing an EnqueuedTask
   */
  updateDocuments(t, e) {
    return i(this, r).put({
      path: `indexes/${this.uid}/documents`,
      params: e,
      body: t
    });
  }
  /**
   * Add or update multiples documents to an index in batches
   *
   * @param documents - Array of Document objects to add/update
   * @param batchSize - Size of the batch
   * @param options - Options on document update
   * @returns Promise containing array of enqueued task objects for each batch
   */
  updateDocumentsInBatches(t, e = 1e3, s) {
    const n = [];
    for (let o = 0; o < t.length; o += e)
      n.push(
        this.updateDocuments(t.slice(o, o + e), s)
      );
    return n;
  }
  /**
   * Add or update multiples documents in a string format to an index. It only
   * supports csv, ndjson and json formats.
   *
   * @param documents - Documents provided in a string to add/update
   * @param contentType - Content type of your document:
   *   'text/csv'|'application/x-ndjson'|'application/json'
   * @param queryParams - Options on raw document addition
   * @returns Promise containing an EnqueuedTask
   */
  updateDocumentsFromString(t, e, s) {
    return i(this, r).put({
      path: `indexes/${this.uid}/documents`,
      body: t,
      params: s,
      contentType: e
    });
  }
  /**
   * Delete one document
   *
   * @param documentId - Id of Document to delete
   * @returns Promise containing an EnqueuedTask
   */
  deleteDocument(t) {
    return i(this, r).delete({
      path: `indexes/${this.uid}/documents/${t}`
    });
  }
  /**
   * Delete multiples documents of an index.
   *
   * @param params - Params value can be:
   *
   *   - DocumentsDeletionQuery: An object containing the parameters to customize
   *       your document deletion. Only available in Meilisearch v1.2 and newer
   *   - DocumentsIds: An array of document ids to delete
   *
   * @returns Promise containing an EnqueuedTask
   */
  deleteDocuments(t) {
    const s = !Array.isArray(t) && typeof t == "object" ? "documents/delete" : "documents/delete-batch";
    return i(this, r).post({
      path: `indexes/${this.uid}/${s}`,
      body: t
    });
  }
  /**
   * Delete all documents of an index
   *
   * @returns Promise containing an EnqueuedTask
   */
  deleteAllDocuments() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/documents`
    });
  }
  /**
   * This is an EXPERIMENTAL feature, which may break without a major version.
   * It's available after Meilisearch v1.10.
   *
   * More info about the feature:
   * https://github.com/orgs/meilisearch/discussions/762 More info about
   * experimental features in general:
   * https://www.meilisearch.com/docs/reference/api/experimental-features
   *
   * @param options - Object containing the function string and related options
   * @returns Promise containing an EnqueuedTask
   */
  updateDocumentsByFunction(t) {
    return i(this, r).post({
      path: `indexes/${this.uid}/documents/edit`,
      body: t
    });
  }
  ///
  /// SETTINGS
  ///
  /**
   * Retrieve all settings
   *
   * @returns Promise containing Settings object
   */
  async getSettings() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings`
    });
  }
  /**
   * Update all settings Any parameters not provided will be left unchanged.
   *
   * @param settings - Object containing parameters with their updated values
   * @returns Promise containing an EnqueuedTask
   */
  updateSettings(t) {
    return i(this, r).patch({
      path: `indexes/${this.uid}/settings`,
      body: t
    });
  }
  /**
   * Reset settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSettings() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings`
    });
  }
  ///
  /// PAGINATION SETTINGS
  ///
  /**
   * Get the pagination settings.
   *
   * @returns Promise containing object of pagination settings
   */
  async getPagination() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/pagination`
    });
  }
  /**
   * Update the pagination settings.
   *
   * @param pagination - Pagination object
   * @returns Promise containing an EnqueuedTask
   */
  updatePagination(t) {
    return i(this, r).patch({
      path: `indexes/${this.uid}/settings/pagination`,
      body: t
    });
  }
  /**
   * Reset the pagination settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetPagination() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/pagination`
    });
  }
  ///
  /// SYNONYMS
  ///
  /**
   * Get the list of all synonyms
   *
   * @returns Promise containing record of synonym mappings
   */
  async getSynonyms() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/synonyms`
    });
  }
  /**
   * Update the list of synonyms. Overwrite the old list.
   *
   * @param synonyms - Mapping of synonyms with their associated words
   * @returns Promise containing an EnqueuedTask
   */
  updateSynonyms(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/synonyms`,
      body: t
    });
  }
  /**
   * Reset the synonym list to be empty again
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSynonyms() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/synonyms`
    });
  }
  ///
  /// STOP WORDS
  ///
  /**
   * Get the list of all stop-words
   *
   * @returns Promise containing array of stop-words
   */
  async getStopWords() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/stop-words`
    });
  }
  /**
   * Update the list of stop-words. Overwrite the old list.
   *
   * @param stopWords - Array of strings that contains the stop-words.
   * @returns Promise containing an EnqueuedTask
   */
  updateStopWords(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/stop-words`,
      body: t
    });
  }
  /**
   * Reset the stop-words list to be empty again
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetStopWords() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/stop-words`
    });
  }
  ///
  /// RANKING RULES
  ///
  /**
   * Get the list of all ranking-rules
   *
   * @returns Promise containing array of ranking-rules
   */
  async getRankingRules() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/ranking-rules`
    });
  }
  /**
   * Update the list of ranking-rules. Overwrite the old list.
   *
   * @param rankingRules - Array that contain ranking rules sorted by order of
   *   importance.
   * @returns Promise containing an EnqueuedTask
   */
  updateRankingRules(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/ranking-rules`,
      body: t
    });
  }
  /**
   * Reset the ranking rules list to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetRankingRules() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/ranking-rules`
    });
  }
  ///
  /// DISTINCT ATTRIBUTE
  ///
  /**
   * Get the distinct-attribute
   *
   * @returns Promise containing the distinct-attribute of the index
   */
  async getDistinctAttribute() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/distinct-attribute`
    });
  }
  /**
   * Update the distinct-attribute.
   *
   * @param distinctAttribute - Field name of the distinct-attribute
   * @returns Promise containing an EnqueuedTask
   */
  updateDistinctAttribute(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/distinct-attribute`,
      body: t
    });
  }
  /**
   * Reset the distinct-attribute.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetDistinctAttribute() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/distinct-attribute`
    });
  }
  ///
  /// FILTERABLE ATTRIBUTES
  ///
  /**
   * Get the filterable-attributes
   *
   * @returns Promise containing an array of filterable-attributes
   */
  async getFilterableAttributes() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/filterable-attributes`
    });
  }
  /**
   * Update the filterable-attributes.
   *
   * @param filterableAttributes - Array of strings containing the attributes
   *   that can be used as filters at query time
   * @returns Promise containing an EnqueuedTask
   */
  updateFilterableAttributes(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/filterable-attributes`,
      body: t
    });
  }
  /**
   * Reset the filterable-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetFilterableAttributes() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/filterable-attributes`
    });
  }
  ///
  /// SORTABLE ATTRIBUTES
  ///
  /**
   * Get the sortable-attributes
   *
   * @returns Promise containing array of sortable-attributes
   */
  async getSortableAttributes() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/sortable-attributes`
    });
  }
  /**
   * Update the sortable-attributes.
   *
   * @param sortableAttributes - Array of strings containing the attributes that
   *   can be used to sort search results at query time
   * @returns Promise containing an EnqueuedTask
   */
  updateSortableAttributes(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/sortable-attributes`,
      body: t
    });
  }
  /**
   * Reset the sortable-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSortableAttributes() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/sortable-attributes`
    });
  }
  ///
  /// SEARCHABLE ATTRIBUTE
  ///
  /**
   * Get the searchable-attributes
   *
   * @returns Promise containing array of searchable-attributes
   */
  async getSearchableAttributes() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/searchable-attributes`
    });
  }
  /**
   * Update the searchable-attributes.
   *
   * @param searchableAttributes - Array of strings that contains searchable
   *   attributes sorted by order of importance(most to least important)
   * @returns Promise containing an EnqueuedTask
   */
  updateSearchableAttributes(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/searchable-attributes`,
      body: t
    });
  }
  /**
   * Reset the searchable-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSearchableAttributes() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/searchable-attributes`
    });
  }
  ///
  /// DISPLAYED ATTRIBUTE
  ///
  /**
   * Get the displayed-attributes
   *
   * @returns Promise containing array of displayed-attributes
   */
  async getDisplayedAttributes() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/displayed-attributes`
    });
  }
  /**
   * Update the displayed-attributes.
   *
   * @param displayedAttributes - Array of strings that contains attributes of
   *   an index to display
   * @returns Promise containing an EnqueuedTask
   */
  updateDisplayedAttributes(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/displayed-attributes`,
      body: t
    });
  }
  /**
   * Reset the displayed-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetDisplayedAttributes() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/displayed-attributes`
    });
  }
  ///
  /// TYPO TOLERANCE
  ///
  /**
   * Get the typo tolerance settings.
   *
   * @returns Promise containing the typo tolerance settings.
   */
  async getTypoTolerance() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/typo-tolerance`
    });
  }
  /**
   * Update the typo tolerance settings.
   *
   * @param typoTolerance - Object containing the custom typo tolerance
   *   settings.
   * @returns Promise containing object of the enqueued update
   */
  updateTypoTolerance(t) {
    return i(this, r).patch({
      path: `indexes/${this.uid}/settings/typo-tolerance`,
      body: t
    });
  }
  /**
   * Reset the typo tolerance settings.
   *
   * @returns Promise containing object of the enqueued update
   */
  resetTypoTolerance() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/typo-tolerance`
    });
  }
  ///
  /// FACETING
  ///
  /**
   * Get the faceting settings.
   *
   * @returns Promise containing object of faceting index settings
   */
  async getFaceting() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/faceting`
    });
  }
  /**
   * Update the faceting settings.
   *
   * @param faceting - Faceting index settings object
   * @returns Promise containing an EnqueuedTask
   */
  updateFaceting(t) {
    return i(this, r).patch({
      path: `indexes/${this.uid}/settings/faceting`,
      body: t
    });
  }
  /**
   * Reset the faceting settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetFaceting() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/faceting`
    });
  }
  ///
  /// SEPARATOR TOKENS
  ///
  /**
   * Get the list of all separator tokens.
   *
   * @returns Promise containing array of separator tokens
   */
  async getSeparatorTokens() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/separator-tokens`
    });
  }
  /**
   * Update the list of separator tokens. Overwrite the old list.
   *
   * @param separatorTokens - Array that contains separator tokens.
   * @returns Promise containing an EnqueuedTask or null
   */
  updateSeparatorTokens(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/separator-tokens`,
      body: t
    });
  }
  /**
   * Reset the separator tokens list to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSeparatorTokens() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/separator-tokens`
    });
  }
  ///
  /// NON-SEPARATOR TOKENS
  ///
  /**
   * Get the list of all non-separator tokens.
   *
   * @returns Promise containing array of non-separator tokens
   */
  async getNonSeparatorTokens() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/non-separator-tokens`
    });
  }
  /**
   * Update the list of non-separator tokens. Overwrite the old list.
   *
   * @param nonSeparatorTokens - Array that contains non-separator tokens.
   * @returns Promise containing an EnqueuedTask or null
   */
  updateNonSeparatorTokens(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/non-separator-tokens`,
      body: t
    });
  }
  /**
   * Reset the non-separator tokens list to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetNonSeparatorTokens() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/non-separator-tokens`
    });
  }
  ///
  /// DICTIONARY
  ///
  /**
   * Get the dictionary settings of a Meilisearch index.
   *
   * @returns Promise containing the dictionary settings
   */
  async getDictionary() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/dictionary`
    });
  }
  /**
   * Update the dictionary settings. Overwrite the old settings.
   *
   * @param dictionary - Array that contains the new dictionary settings.
   * @returns Promise containing an EnqueuedTask or null
   */
  updateDictionary(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/dictionary`,
      body: t
    });
  }
  /**
   * Reset the dictionary settings to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetDictionary() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/dictionary`
    });
  }
  ///
  /// PROXIMITY PRECISION
  ///
  /**
   * Get the proximity precision settings of a Meilisearch index.
   *
   * @returns Promise containing the proximity precision settings
   */
  async getProximityPrecision() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/proximity-precision`
    });
  }
  /**
   * Update the proximity precision settings. Overwrite the old settings.
   *
   * @param proximityPrecision - String that contains the new proximity
   *   precision settings.
   * @returns Promise containing an EnqueuedTask or null
   */
  updateProximityPrecision(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/proximity-precision`,
      body: t
    });
  }
  /**
   * Reset the proximity precision settings to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetProximityPrecision() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/proximity-precision`
    });
  }
  ///
  /// EMBEDDERS
  ///
  /**
   * Get the embedders settings of a Meilisearch index.
   *
   * @returns Promise containing the embedders settings
   */
  async getEmbedders() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/embedders`
    });
  }
  /**
   * Update the embedders settings. Overwrite the old settings.
   *
   * @param embedders - Object that contains the new embedders settings.
   * @returns Promise containing an EnqueuedTask or null
   */
  updateEmbedders(t) {
    return i(this, r).patch({
      path: `indexes/${this.uid}/settings/embedders`,
      body: t
    });
  }
  /**
   * Reset the embedders settings to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetEmbedders() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/embedders`
    });
  }
  ///
  /// SEARCHCUTOFFMS SETTINGS
  ///
  /**
   * Get the SearchCutoffMs settings.
   *
   * @returns Promise containing object of SearchCutoffMs settings
   */
  async getSearchCutoffMs() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/search-cutoff-ms`
    });
  }
  /**
   * Update the SearchCutoffMs settings.
   *
   * @param searchCutoffMs - Object containing SearchCutoffMsSettings
   * @returns Promise containing an EnqueuedTask
   */
  updateSearchCutoffMs(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/search-cutoff-ms`,
      body: t
    });
  }
  /**
   * Reset the SearchCutoffMs settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSearchCutoffMs() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/search-cutoff-ms`
    });
  }
  ///
  /// LOCALIZED ATTRIBUTES SETTINGS
  ///
  /**
   * Get the localized attributes settings.
   *
   * @returns Promise containing object of localized attributes settings
   */
  async getLocalizedAttributes() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/localized-attributes`
    });
  }
  /**
   * Update the localized attributes settings.
   *
   * @param localizedAttributes - Localized attributes object
   * @returns Promise containing an EnqueuedTask
   */
  updateLocalizedAttributes(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/localized-attributes`,
      body: t
    });
  }
  /**
   * Reset the localized attributes settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetLocalizedAttributes() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/localized-attributes`
    });
  }
  ///
  /// FACET SEARCH SETTINGS
  ///
  /**
   * Get the facet search settings.
   *
   * @returns Promise containing object of facet search settings
   */
  async getFacetSearch() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/facet-search`
    });
  }
  /**
   * Update the facet search settings.
   *
   * @param facetSearch - Boolean value
   * @returns Promise containing an EnqueuedTask
   */
  updateFacetSearch(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/facet-search`,
      body: t
    });
  }
  /**
   * Reset the facet search settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetFacetSearch() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/facet-search`
    });
  }
  ///
  /// PREFIX SEARCH SETTINGS
  ///
  /**
   * Get the prefix search settings.
   *
   * @returns Promise containing object of prefix search settings
   */
  async getPrefixSearch() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/prefix-search`
    });
  }
  /**
   * Update the prefix search settings.
   *
   * @param prefixSearch - PrefixSearch value
   * @returns Promise containing an EnqueuedTask
   */
  updatePrefixSearch(t) {
    return i(this, r).put({
      path: `indexes/${this.uid}/settings/prefix-search`,
      body: t
    });
  }
  /**
   * Reset the prefix search settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetPrefixSearch() {
    return i(this, r).delete({
      path: `indexes/${this.uid}/settings/prefix-search`
    });
  }
  ///
  /// CHAT SETTINGS
  ///
  /**
   * Get the index's chat settings.
   *
   * @returns Promise containing a ChatSettings object
   */
  async getChat() {
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/settings/chat`
    });
  }
  /**
   * Update the index's chat settings.
   *
   * @param chatSettings - ChatSettingsPayload object
   * @returns Promise containing an EnqueuedTask
   */
  updateChat(t) {
    return i(this, r).patch({
      path: `indexes/${this.uid}/settings/chat`,
      body: t
    });
  }
}
r = new WeakMap();
var v;
class lt {
  constructor(t) {
    l(this, v, void 0);
    _(this, v, t);
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/batches#get-one-batch} */
  async getBatch(t) {
    return await i(this, v).get({ path: `batches/${t}` });
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/batches#get-batches} */
  async getBatches(t) {
    return await i(this, v).get({ path: "batches", params: t });
  }
}
v = new WeakMap();
var y, T;
class _t {
  constructor(t, e) {
    l(this, y, void 0);
    l(this, T, void 0);
    _(this, y, t), _(this, T, e);
  }
  /**
   * Get the settings of a chat workspace.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#get-chat-workspace-settings}
   */
  async get() {
    return await i(this, y).get({
      path: `chats/${i(this, T)}/settings`
    });
  }
  /**
   * Update the settings of a chat workspace.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#update-chat-workspace-settings}
   */
  async update(t) {
    return await i(this, y).patch({
      path: `chats/${i(this, T)}/settings`,
      body: t
    });
  }
  /**
   * Reset the settings of a chat workspace.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#reset-chat-workspace-settings}
   */
  async reset() {
    await i(this, y).delete({
      path: `chats/${i(this, T)}/settings`
    });
  }
  /**
   * Create a chat completion using an OpenAI-compatible interface.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#chat-completions}
   */
  async streamCompletion(t) {
    if (!t.stream)
      throw new Error("The SDK only supports streaming");
    return await i(this, y).postStream({
      path: `chats/${i(this, T)}/chat/completions`,
      body: t
    });
  }
}
y = new WeakMap(), T = new WeakMap();
var C, M, f;
class pt {
  /**
   * Creates new MeiliSearch instance
   *
   * @param config - Configuration object
   */
  constructor(t) {
    d(this, "config");
    d(this, "httpRequest");
    l(this, C, void 0);
    l(this, M, void 0);
    l(this, f, void 0);
    this.config = t, this.httpRequest = new H(t), _(this, C, new K(
      this.httpRequest,
      t.defaultWaitOptions
    )), _(this, M, new lt(this.httpRequest)), _(this, f, G(
      this.httpRequest,
      this.tasks
    ));
  }
  get tasks() {
    return i(this, C);
  }
  get batches() {
    return i(this, M);
  }
  /**
   * Return an Index instance
   *
   * @param indexUid - The index UID
   * @returns Instance of Index
   */
  index(t) {
    return new A(this.config, t);
  }
  /**
   * Gather information about an index by calling MeiliSearch and return an
   * Index instance with the gathered information
   *
   * @param indexUid - The index UID
   * @returns Promise returning Index instance
   */
  async getIndex(t) {
    return new A(this.config, t).fetchInfo();
  }
  /**
   * Gather information about an index by calling MeiliSearch and return the raw
   * JSON response
   *
   * @param indexUid - The index UID
   * @returns Promise returning index information
   */
  async getRawIndex(t) {
    return new A(this.config, t).getRawInfo();
  }
  /**
   * Get all the indexes as Index instances.
   *
   * @param parameters - Parameters to browse the indexes
   * @returns Promise returning array of raw index information
   */
  async getIndexes(t) {
    const e = await this.getRawIndexes(t), s = e.results.map(
      (n) => new A(this.config, n.uid, n.primaryKey)
    );
    return { ...e, results: s };
  }
  /**
   * Get all the indexes in their raw value (no Index instances).
   *
   * @param parameters - Parameters to browse the indexes
   * @returns Promise returning array of raw index information
   */
  async getRawIndexes(t) {
    return await this.httpRequest.get({
      path: "indexes",
      params: t
    });
  }
  /**
   * Create a new index
   *
   * @param uid - The index UID
   * @param options - Index options
   * @returns Promise returning Index instance
   */
  createIndex(t, e) {
    return A.create(t, e, this.config);
  }
  /**
   * Update an index
   *
   * @param uid - The index UID
   * @param options - Index options to update
   * @returns Promise returning Index instance after updating
   */
  updateIndex(t, e) {
    return new A(this.config, t).update(e);
  }
  /**
   * Delete an index
   *
   * @param uid - The index UID
   * @returns Promise which resolves when index is deleted successfully
   */
  deleteIndex(t) {
    return new A(this.config, t).delete();
  }
  /**
   * Deletes an index if it already exists.
   *
   * @param uid - The index UID
   * @returns Promise which resolves to true when index exists and is deleted
   *   successfully, otherwise false if it does not exist
   */
  async deleteIndexIfExists(t) {
    var e;
    try {
      return await this.deleteIndex(t), !0;
    } catch (s) {
      if (((e = s == null ? void 0 : s.cause) == null ? void 0 : e.code) === it.INDEX_NOT_FOUND)
        return !1;
      throw s;
    }
  }
  /**
   * Swaps a list of index tuples.
   *
   * @param params - List of indexes tuples to swap.
   * @returns Promise returning object of the enqueued task
   */
  swapIndexes(t) {
    return i(this, f).post({
      path: "swap-indexes",
      body: t
    });
  }
  ///
  /// Multi Search
  ///
  /**
   * Perform multiple search queries.
   *
   * It is possible to make multiple search queries on the same index or on
   * different ones. With network feature enabled, you can also search across
   * remote instances.
   *
   * @example
   *
   * ```ts
   * client.multiSearch({
   *   queries: [
   *     { indexUid: "movies", q: "wonder" },
   *     { indexUid: "books", q: "flower" },
   *   ],
   * });
   *
   * // Federated search with remote instance (requires network feature enabled)
   * client.multiSearch({
   *   federation: {},
   *   queries: [
   *     {
   *       indexUid: "movies",
   *       q: "wonder",
   *       federationOptions: {
   *         remote: "meilisearch instance name",
   *       },
   *     },
   *     {
   *       indexUid: "movies",
   *       q: "wonder",
   *       federationOptions: {
   *         remote: "meilisearch instance name",
   *       },
   *     },
   *   ],
   * });
   * ```
   *
   * @param queries - Search queries
   * @param extraRequestInit - Additional request configuration options
   * @returns Promise containing the search responses
   * @see {@link https://www.meilisearch.com/docs/learn/multi_search/implement_sharding#perform-a-search}
   */
  async multiSearch(t, e) {
    return await this.httpRequest.post({
      path: "multi-search",
      body: t,
      extraRequestInit: e
    });
  }
  ///
  /// CHATS
  ///
  /**
   * Get a chat workspace instance
   *
   * @param workspace - The chat workspace UID
   * @returns Instance of ChatWorkspace
   */
  chat(t) {
    return new _t(this.httpRequest, t);
  }
  /**
   * Get all chat workspaces
   *
   * @returns Promise returning an array of chat workspaces UIDs
   */
  async getChatWorkspaces() {
    return await this.httpRequest.get({
      path: "chats"
    });
  }
  ///
  /// WEBHOOKS
  ///
  /**
   * Get all webhooks
   *
   * @returns Promise returning an object with webhooks
   */
  async getWebhooks() {
    return await this.httpRequest.get({ path: "webhooks" });
  }
  /**
   * Get a webhook
   *
   * @param uuid - Webhook UUID
   * @returns Promise returning the webhook
   */
  async getWebhook(t) {
    return await this.httpRequest.get({ path: `webhooks/${t}` });
  }
  /**
   * Create a webhook
   *
   * @param webhook - Webhook to create
   * @returns Promise returning the created webhook
   */
  async createWebhook(t) {
    return await this.httpRequest.post({ path: "webhooks", body: t });
  }
  /**
   * Update a webhook
   *
   * @param uuid - Webhook UUID
   * @param webhook - Webhook to update
   * @returns Promise returning the updated webhook
   */
  async updateWebhook(t, e) {
    return await this.httpRequest.patch({
      path: `webhooks/${t}`,
      body: e
    });
  }
  /**
   * Delete a webhook
   *
   * @param uuid - Webhook UUID
   * @returns Promise returning void
   */
  async deleteWebhook(t) {
    await this.httpRequest.delete({ path: `webhooks/${t}` });
  }
  ///
  ///  Network
  ///
  /**
   * {@link https://www.meilisearch.com/docs/reference/api/network#get-the-network-object}
   *
   * @experimental
   */
  async getNetwork() {
    return await this.httpRequest.get({ path: "network" });
  }
  /**
   * {@link https://www.meilisearch.com/docs/reference/api/network#update-the-network-object}
   *
   * @experimental
   */
  async updateNetwork(t) {
    return await this.httpRequest.patch({ path: "network", body: t });
  }
  ///
  /// KEYS
  ///
  /**
   * Get all API keys
   *
   * @param parameters - Parameters to browse the indexes
   * @returns Promise returning an object with keys
   */
  async getKeys(t) {
    const e = await this.httpRequest.get({
      path: "keys",
      params: t
    });
    return e.results = e.results.map((s) => ({
      ...s,
      createdAt: new Date(s.createdAt),
      updatedAt: new Date(s.updatedAt)
    })), e;
  }
  /**
   * Get one API key
   *
   * @param keyOrUid - Key or uid of the API key
   * @returns Promise returning a key
   */
  async getKey(t) {
    return await this.httpRequest.get({
      path: `keys/${t}`
    });
  }
  /**
   * Create one API key
   *
   * @param options - Key options
   * @returns Promise returning a key
   */
  async createKey(t) {
    return await this.httpRequest.post({
      path: "keys",
      body: t
    });
  }
  /**
   * Update one API key
   *
   * @param keyOrUid - Key
   * @param options - Key options
   * @returns Promise returning a key
   */
  async updateKey(t, e) {
    return await this.httpRequest.patch({
      path: `keys/${t}`,
      body: e
    });
  }
  /**
   * Delete one API key
   *
   * @param keyOrUid - Key
   * @returns
   */
  async deleteKey(t) {
    await this.httpRequest.delete({ path: `keys/${t}` });
  }
  ///
  /// HEALTH
  ///
  /**
   * Checks if the server is healthy, otherwise an error will be thrown.
   *
   * @returns Promise returning an object with health details
   */
  async health() {
    return await this.httpRequest.get({ path: "health" });
  }
  /**
   * Checks if the server is healthy, return true or false.
   *
   * @returns Promise returning a boolean
   */
  async isHealthy() {
    try {
      const { status: t } = await this.health();
      return t === "available";
    } catch {
      return !1;
    }
  }
  ///
  /// STATS
  ///
  /**
   * Get the stats of all the database
   *
   * @returns Promise returning object of all the stats
   */
  async getStats() {
    return await this.httpRequest.get({ path: "stats" });
  }
  ///
  /// VERSION
  ///
  /**
   * Get the version of MeiliSearch
   *
   * @returns Promise returning object with version details
   */
  async getVersion() {
    return await this.httpRequest.get({ path: "version" });
  }
  ///
  /// DUMPS
  ///
  /**
   * Creates a dump
   *
   * @returns Promise returning object of the enqueued task
   */
  createDump() {
    return i(this, f).post({
      path: "dumps"
    });
  }
  ///
  /// SNAPSHOTS
  ///
  /**
   * Creates a snapshot
   *
   * @returns Promise returning object of the enqueued task
   */
  createSnapshot() {
    return i(this, f).post({
      path: "snapshots"
    });
  }
  ///
  /// EXPERIMENTAL-FEATURES
  ///
  /** {@link https://www.meilisearch.com/docs/reference/api/experimental_features#get-all-experimental-features} */
  async getExperimentalFeatures() {
    return await this.httpRequest.get({
      path: "experimental-features"
    });
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/experimental_features#configure-experimental-features} */
  async updateExperimentalFeatures(t) {
    return await this.httpRequest.patch({
      path: "experimental-features",
      body: t
    });
  }
}
C = new WeakMap(), M = new WeakMap(), f = new WeakMap();
class mt {
  constructor(t) {
    d(this, "client");
    d(this, "options");
    this.options = {
      placeholder: "Search...",
      limit: 10,
      perPage: 10,
      fuzzy: !0,
      filters: "",
      sort: "",
      mockData: t.mockData !== !1,
      // 开发测试阶段默认禁用模拟数据
      ...t
    }, console.log("🔧 SearchService构造函数配置:", {
      host: this.options.host,
      apiKey: this.options.apiKey ? "***REDACTED***" : "未提供",
      indexName: this.options.indexName,
      mockData: this.options.mockData,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }), this.client = new pt({
      host: this.options.host,
      apiKey: this.options.apiKey
    }), console.log("✅ MeiliSearch客户端创建成功:", this.client);
  }
  async search(t, e = 1) {
    if (console.log("🔍 执行搜索:", {
      query: t,
      page: e,
      mockData: this.options.mockData,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }), !t.trim())
      return console.log("📭 空查询，返回空结果"), {
        hits: [],
        query: "",
        processingTimeMs: 0,
        limit: this.options.perPage || this.options.limit,
        offset: 0,
        estimatedTotalHits: 0
      };
    if (this.options.mockData)
      return console.log("🎭 使用模拟数据模式"), this.getMockSearchResults(t, e);
    try {
      console.log("🌐 连接到真实Meilisearch服务器:", {
        host: this.options.host,
        indexName: this.options.indexName,
        query: t,
        page: e,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      const s = this.client.index(this.options.indexName);
      console.log("📋 获取索引对象:", this.options.indexName);
      const n = {
        limit: this.options.perPage || this.options.limit,
        offset: (e - 1) * (this.options.perPage || this.options.limit),
        matchingStrategy: this.options.fuzzy ? "all" : "last"
      };
      this.options.filters && (n.filter = this.options.filters, console.log("🔍 添加过滤条件:", this.options.filters)), this.options.sort && (n.sort = [this.options.sort], console.log("🔄 添加排序条件:", this.options.sort)), console.log("📤 发送搜索请求:", {
        query: t,
        searchParams: n,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      const o = await s.search(t, n);
      return console.log("✅ 搜索成功:", {
        hits: o.hits.length,
        estimatedTotalHits: o.estimatedTotalHits,
        processingTimeMs: o.processingTimeMs,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }), o;
    } catch (s) {
      throw console.error("❌ 搜索失败:", {
        error: s,
        message: s.message,
        stack: s.stack,
        query: t,
        host: this.options.host,
        indexName: this.options.indexName,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }), s;
    }
  }
  // 获取模拟搜索结果
  getMockSearchResults(t, e = 1) {
    let s = [];
    switch (this.options.indexName) {
      case "books":
        s = [
          {
            id: 1,
            title: "Getting Started with Meilisearch",
            author: "John Doe",
            body: "Learn how to set up and configure Meilisearch for your projects...",
            tags: ["meilisearch", "tutorial"],
            date: "2023-01-15"
          },
          {
            id: 2,
            title: "Advanced Meilisearch Techniques",
            author: "Jane Smith",
            body: "Master advanced filtering, sorting, and optimization techniques...",
            tags: ["meilisearch", "advanced"],
            date: "2023-02-20"
          },
          {
            id: 3,
            title: "Building Search UI with React",
            author: "Bob Johnson",
            body: "Create beautiful search interfaces using React and Meilisearch...",
            tags: ["react", "ui"],
            date: "2023-03-10"
          },
          {
            id: 4,
            title: "Search Engine Optimization",
            author: "Alice Brown",
            body: "Optimize your search results for better performance...",
            tags: ["seo", "optimization"],
            date: "2023-04-05"
          },
          {
            id: 5,
            title: "Meilisearch vs Elasticsearch",
            author: "Charlie Davis",
            body: "Compare Meilisearch and Elasticsearch for your use case...",
            tags: ["comparison", "elasticsearch"],
            date: "2023-05-12"
          }
        ];
        break;
      case "posts":
        s = [
          {
            id: 1,
            title: "Getting Started with Meilisearch",
            body: "Learn how to set up and configure Meilisearch...",
            tags: ["meilisearch", "tutorial"],
            date: "2023-01-15"
          },
          {
            id: 2,
            title: "Building a Search Widget with React",
            body: "Create a beautiful and responsive search widget...",
            tags: ["react", "meilisearch", "ui"],
            date: "2023-02-20"
          },
          {
            id: 3,
            title: "Optimizing Search Performance",
            body: "Discover best practices for optimizing search performance...",
            tags: ["performance", "optimization"],
            date: "2023-03-10"
          },
          {
            id: 4,
            title: "Advanced Filtering and Sorting",
            body: "Master advanced filtering and sorting capabilities...",
            tags: ["advanced", "filtering"],
            date: "2023-04-05"
          },
          {
            id: 5,
            title: "Meilisearch vs Elasticsearch",
            body: "Compare Meilisearch and Elasticsearch...",
            tags: ["comparison", "elasticsearch"],
            date: "2023-05-12"
          }
        ];
        break;
      default:
        s = [
          {
            id: 1,
            title: "Sample Item 1",
            body: "This is the content of sample item 1...",
            tags: ["sample", "item"],
            date: "2023-01-15"
          },
          {
            id: 2,
            title: "Sample Item 2",
            body: "This is the content of sample item 2...",
            tags: ["sample", "item"],
            date: "2023-02-20"
          },
          {
            id: 3,
            title: "Sample Item 3",
            body: "This is the content of sample item 3...",
            tags: ["sample", "item"],
            date: "2023-03-10"
          }
        ];
    }
    let n = s;
    if (t) {
      const u = t.toLowerCase();
      n = s.filter(
        (p) => p.title.toLowerCase().includes(u) || p.body && p.body.toLowerCase().includes(u) || p.tags && p.tags.some(($) => $.toLowerCase().includes(u))
      );
    }
    const o = this.options.perPage || this.options.limit, h = (e - 1) * o;
    return {
      hits: n.slice(h, h + o),
      query: t,
      processingTimeMs: Math.floor(Math.random() * 100),
      limit: o,
      offset: h,
      estimatedTotalHits: n.length
    };
  }
  debounce(t, e = 300) {
    let s = null;
    return (...n) => (s && clearTimeout(s), new Promise((o) => {
      typeof window < "u" ? s = window.setTimeout(() => {
        o(t(...n));
      }, e) : o(t(...n));
    }));
  }
}
const gt = `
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
`, It = (a = "meili-search-widget-styles") => {
  if (!document.getElementById(a)) {
    const t = document.createElement("style");
    t.id = a, t.textContent = gt, document.head.appendChild(t);
  }
};
class bt {
  constructor(t, e) {
    d(this, "container");
    d(this, "options");
    d(this, "searchService");
    d(this, "input");
    d(this, "resultsContainer");
    d(this, "searchTimeout", null);
    this.container = typeof t == "string" ? document.querySelector(t) : t, this.options = e, this.searchService = new mt(this.options), this.init();
  }
  init() {
    this.render(), this.bindEvents();
  }
  render() {
    this.container.innerHTML = `
      <div class="meili-search-widget">
        <input 
          type="text" 
          class="meili-search-input" 
          placeholder="${this.options.placeholder || "Search..."}"
        />
        <div class="meili-search-results"></div>
      </div>
    `, this.input = this.container.querySelector(
      ".meili-search-input"
    ), this.resultsContainer = this.container.querySelector(
      ".meili-search-results"
    ), It();
  }
  bindEvents() {
    this.input.addEventListener("input", (t) => {
      const e = t.target;
      this.debounceSearch(e.value);
    }), document.addEventListener("click", (t) => {
      this.container.contains(t.target) || this.clearResults();
    });
  }
  debounceSearch(t) {
    this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = window.setTimeout(async () => {
      await this.search(t);
    }, 300);
  }
  async search(t) {
    if (!t.trim()) {
      this.clearResults();
      return;
    }
    try {
      this.showLoading();
      const e = await this.searchService.search(t);
      this.renderResults(e.hits);
    } catch (e) {
      console.error("Search error:", e), this.renderError("An error occurred during search");
    }
  }
  showLoading() {
    this.resultsContainer.innerHTML = '<div class="meili-search-loading">Loading...</div>';
  }
  renderResults(t) {
    if (t.length === 0) {
      this.resultsContainer.innerHTML = '<div class="meili-search-no-results">No results found</div>';
      return;
    }
    this.resultsContainer.innerHTML = t.map((e) => `<div class="meili-search-result-item">${e.title || e.name || JSON.stringify(e).substring(0, 50)}</div>`).join("");
  }
  renderError(t) {
    this.resultsContainer.innerHTML = `<div class="meili-search-no-results">${t}</div>`;
  }
  clearResults() {
    this.resultsContainer.innerHTML = "";
  }
  // 公共方法
  destroy() {
    this.searchTimeout && clearTimeout(this.searchTimeout), this.container.innerHTML = "";
  }
}
typeof window < "u" && (window.MeiliSearchWidget = bt);
export {
  bt as MeiliSearchWidget
};
