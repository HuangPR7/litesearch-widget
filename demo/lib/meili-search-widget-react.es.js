var Je = Object.defineProperty;
var Qe = (a, e, t) => e in a ? Je(a, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : a[e] = t;
var E = (a, e, t) => (Qe(a, typeof e != "symbol" ? e + "" : e, t), t), ke = (a, e, t) => {
  if (!e.has(a))
    throw TypeError("Cannot " + t);
};
var r = (a, e, t) => (ke(a, e, "read from private field"), t ? t.call(a) : e.get(a)), w = (a, e, t) => {
  if (e.has(a))
    throw TypeError("Cannot add the same private member more than once");
  e instanceof WeakSet ? e.add(a) : e.set(a, t);
}, S = (a, e, t, s) => (ke(a, e, "write to private field"), s ? s.call(a, t) : e.set(a, t), t);
var L = (a, e, t) => (ke(a, e, "access private method"), t);
import Ze, { useState as ne, useRef as fe, useEffect as be } from "react";
var Le = { exports: {} }, oe = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fe;
function et() {
  if (Fe)
    return oe;
  Fe = 1;
  var a = Symbol.for("react.transitional.element"), e = Symbol.for("react.fragment");
  function t(s, n, o) {
    var d = null;
    if (o !== void 0 && (d = "" + o), n.key !== void 0 && (d = "" + n.key), "key" in n) {
      o = {};
      for (var l in n)
        l !== "key" && (o[l] = n[l]);
    } else
      o = n;
    return n = o.ref, {
      $$typeof: a,
      type: s,
      key: d,
      ref: n !== void 0 ? n : null,
      props: o
    };
  }
  return oe.Fragment = e, oe.jsx = t, oe.jsxs = t, oe;
}
var ce = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qe;
function tt() {
  return qe || (qe = 1, process.env.NODE_ENV !== "production" && function() {
    function a(i) {
      if (i == null)
        return null;
      if (typeof i == "function")
        return i.$$typeof === ge ? null : i.displayName || i.name || null;
      if (typeof i == "string")
        return i;
      switch (i) {
        case ie:
          return "Fragment";
        case Se:
          return "Profiler";
        case Te:
          return "StrictMode";
        case Re:
          return "Suspense";
        case ve:
          return "SuspenseList";
        case M:
          return "Activity";
      }
      if (typeof i == "object")
        switch (typeof i.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), i.$$typeof) {
          case f:
            return "Portal";
          case Ae:
            return i.displayName || "Context";
          case ye:
            return (i._context.displayName || "Context") + ".Consumer";
          case R:
            var h = i.render;
            return i = i.displayName, i || (i = h.displayName || h.name || "", i = i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef"), i;
          case xe:
            return h = i.displayName || null, h !== null ? h : a(i.type) || "Memo";
          case re:
            h = i._payload, i = i._init;
            try {
              return a(i(h));
            } catch {
            }
        }
      return null;
    }
    function e(i) {
      return "" + i;
    }
    function t(i) {
      try {
        e(i);
        var h = !1;
      } catch {
        h = !0;
      }
      if (h) {
        h = console;
        var g = h.error, I = typeof Symbol == "function" && Symbol.toStringTag && i[Symbol.toStringTag] || i.constructor.name || "Object";
        return g.call(
          h,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          I
        ), e(i);
      }
    }
    function s(i) {
      if (i === ie)
        return "<>";
      if (typeof i == "object" && i !== null && i.$$typeof === re)
        return "<...>";
      try {
        var h = a(i);
        return h ? "<" + h + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function n() {
      var i = y.A;
      return i === null ? null : i.getOwner();
    }
    function o() {
      return Error("react-stack-top-frame");
    }
    function d(i) {
      if ($.call(i, "key")) {
        var h = Object.getOwnPropertyDescriptor(i, "key").get;
        if (h && h.isReactWarning)
          return !1;
      }
      return i.key !== void 0;
    }
    function l(i, h) {
      function g() {
        P || (P = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          h
        ));
      }
      g.isReactWarning = !0, Object.defineProperty(i, "key", {
        get: g,
        configurable: !0
      });
    }
    function p() {
      var i = a(this.type);
      return Q[i] || (Q[i] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), i = this.props.ref, i !== void 0 ? i : null;
    }
    function b(i, h, g, I, x, Z) {
      var m = g.ref;
      return i = {
        $$typeof: me,
        type: i,
        key: h,
        props: g,
        _owner: I
      }, (m !== void 0 ? m : null) !== null ? Object.defineProperty(i, "ref", {
        enumerable: !1,
        get: p
      }) : Object.defineProperty(i, "ref", { enumerable: !1, value: null }), i._store = {}, Object.defineProperty(i._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(i, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(i, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: x
      }), Object.defineProperty(i, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Z
      }), Object.freeze && (Object.freeze(i.props), Object.freeze(i)), i;
    }
    function O(i, h, g, I, x, Z) {
      var m = h.children;
      if (m !== void 0)
        if (I)
          if (B(m)) {
            for (I = 0; I < m.length; I++)
              F(m[I]);
            Object.freeze && Object.freeze(m);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else
          F(m);
      if ($.call(h, "key")) {
        m = a(i);
        var v = Object.keys(h).filter(function(De) {
          return De !== "key";
        });
        I = 0 < v.length ? "{key: someKey, " + v.join(": ..., ") + ": ...}" : "{key: someKey}", V[m + I] || (v = 0 < v.length ? "{" + v.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          I,
          m,
          v,
          m
        ), V[m + I] = !0);
      }
      if (m = null, g !== void 0 && (t(g), m = "" + g), d(h) && (t(h.key), m = "" + h.key), "key" in h) {
        g = {};
        for (var ae in h)
          ae !== "key" && (g[ae] = h[ae]);
      } else
        g = h;
      return m && l(
        g,
        typeof i == "function" ? i.displayName || i.name || "Unknown" : i
      ), b(
        i,
        m,
        g,
        n(),
        x,
        Z
      );
    }
    function F(i) {
      q(i) ? i._store && (i._store.validated = 1) : typeof i == "object" && i !== null && i.$$typeof === re && (i._payload.status === "fulfilled" ? q(i._payload.value) && i._payload.value._store && (i._payload.value._store.validated = 1) : i._store && (i._store.validated = 1));
    }
    function q(i) {
      return typeof i == "object" && i !== null && i.$$typeof === me;
    }
    var k = Ze, me = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), Te = Symbol.for("react.strict_mode"), Se = Symbol.for("react.profiler"), ye = Symbol.for("react.consumer"), Ae = Symbol.for("react.context"), R = Symbol.for("react.forward_ref"), Re = Symbol.for("react.suspense"), ve = Symbol.for("react.suspense_list"), xe = Symbol.for("react.memo"), re = Symbol.for("react.lazy"), M = Symbol.for("react.activity"), ge = Symbol.for("react.client.reference"), y = k.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = Object.prototype.hasOwnProperty, B = Array.isArray, J = console.createTask ? console.createTask : function() {
      return null;
    };
    k = {
      react_stack_bottom_frame: function(i) {
        return i();
      }
    };
    var P, Q = {}, N = k.react_stack_bottom_frame.bind(
      k,
      o
    )(), A = J(s(o)), V = {};
    ce.Fragment = ie, ce.jsx = function(i, h, g) {
      var I = 1e4 > y.recentlyCreatedOwnerStacks++;
      return O(
        i,
        h,
        g,
        !1,
        I ? Error("react-stack-top-frame") : N,
        I ? J(s(i)) : A
      );
    }, ce.jsxs = function(i, h, g) {
      var I = 1e4 > y.recentlyCreatedOwnerStacks++;
      return O(
        i,
        h,
        g,
        !0,
        I ? Error("react-stack-top-frame") : N,
        I ? J(s(i)) : A
      );
    };
  }()), ce;
}
process.env.NODE_ENV === "production" ? Le.exports = et() : Le.exports = tt();
var D = Le.exports;
const st = {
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
class G extends Error {
  constructor() {
    super(...arguments);
    E(this, "name", "MeiliSearchError");
  }
}
class Ve extends G {
  constructor(t, s) {
    super(
      (s == null ? void 0 : s.message) ?? `${t.status}: ${t.statusText}`
    );
    E(this, "name", "MeiliSearchApiError");
    E(this, "cause");
    E(this, "response");
    this.response = t, s !== void 0 && (this.cause = s);
  }
}
class Ue extends G {
  constructor(t, s) {
    super(`Request to ${t} has failed`, { cause: s });
    E(this, "name", "MeiliSearchRequestError");
  }
}
class He extends G {
  constructor(t, s) {
    super(`request timed out after ${t}ms`);
    E(this, "name", "MeiliSearchRequestTimeOutError");
    E(this, "cause");
    this.cause = { timeout: t, requestInit: s };
  }
}
class it extends G {
  constructor(t, s) {
    super(
      `timeout of ${s}ms has exceeded on task ${t} when waiting for it to be resolved.`
    );
    E(this, "name", "MeiliSearchTaskTimeOutError");
    E(this, "cause");
    this.cause = { taskUid: t, timeout: s };
  }
}
const rt = "0.54.0", at = {
  version: rt
};
function nt(a) {
  return a.startsWith("https://") || a.startsWith("http://") ? a : `http://${a}`;
}
function ot(a) {
  return a.endsWith("/") || (a += "/"), a;
}
function ct(a, e) {
  for (const [t, s] of Object.entries(e))
    s != null && a.set(
      t,
      Array.isArray(s) ? s.join() : s instanceof Date ? s.toISOString() : String(s)
    );
}
function dt(a, e) {
  const t = "X-Meilisearch-Client", s = `Meilisearch JavaScript (v${at.version})`, n = "Content-Type", o = "Authorization", d = new Headers(e);
  if (a.apiKey && !d.has(o) && d.set(o, `Bearer ${a.apiKey}`), d.has(n) || d.set(n, "application/json"), a.clientAgents !== void 0) {
    const l = a.clientAgents.concat(s);
    d.set(t, l.join(" ; "));
  } else
    d.set(t, s);
  return d;
}
const Ie = Symbol("<timeout>");
function je(a, e) {
  const { signal: t } = a, s = new AbortController();
  if (t != null) {
    let n = null;
    if (t.aborted)
      s.abort(t.reason);
    else {
      const o = () => s.abort(t.reason);
      t.addEventListener("abort", o, { once: !0 }), n = () => t.removeEventListener("abort", o), s.signal.addEventListener("abort", n, { once: !0 });
    }
    return () => {
      if (t.aborted)
        return;
      const o = setTimeout(() => s.abort(Ie), e), d = () => {
        clearTimeout(o), n !== null && s.signal.removeEventListener("abort", n);
      };
      return t.addEventListener("abort", d, { once: !0 }), () => {
        t.removeEventListener("abort", d), d();
      };
    };
  }
  return a.signal = s.signal, () => {
    const n = setTimeout(() => s.abort(Ie), e);
    return () => clearTimeout(n);
  };
}
var de, W, U, C, Ee, Ke, he, Oe, H, ee, we, Ge;
class Ce {
  constructor(e) {
    /**
     * Combines provided extra {@link RequestInit} headers, provided content type
     * and class instance RequestInit headers, prioritizing them in this order.
     *
     * @returns A new Headers object or the main headers of this class if no
     *   headers are provided
     */
    w(this, Ee);
    /**
     * Prepares common request parameters (URL and RequestInit).
     *
     * @returns Object containing the prepared URL and RequestInit
     */
    w(this, he);
    /**
     * Sends a request with {@link fetch} or a custom HTTP client, combining
     * parameters and class properties.
     *
     * @returns A promise containing the response
     */
    w(this, H);
    /**
     * Sends a request that returns a ReadableStream for streaming responses.
     *
     * @returns A promise containing the response stream
     */
    w(this, we);
    w(this, de, void 0);
    w(this, W, void 0);
    w(this, U, void 0);
    w(this, C, void 0);
    var s;
    const t = ot(nt(e.host));
    try {
      S(this, de, new URL(t));
    } catch (n) {
      throw new G("The provided host is not valid", {
        cause: n
      });
    }
    S(this, W, {
      ...e.requestInit,
      headers: dt(e, (s = e.requestInit) == null ? void 0 : s.headers)
    }), S(this, U, e.httpClient), S(this, C, e.timeout);
  }
  /** Request with GET. */
  get(e) {
    return L(this, H, ee).call(this, e);
  }
  /** Request with POST. */
  post(e) {
    return L(this, H, ee).call(this, { ...e, method: "POST" });
  }
  /** Request with PUT. */
  put(e) {
    return L(this, H, ee).call(this, { ...e, method: "PUT" });
  }
  /** Request with PATCH. */
  patch(e) {
    return L(this, H, ee).call(this, { ...e, method: "PATCH" });
  }
  /** Request with DELETE. */
  delete(e) {
    return L(this, H, ee).call(this, { ...e, method: "DELETE" });
  }
  /** Request with POST that returns a stream. */
  postStream(e) {
    return L(this, we, Ge).call(this, { ...e, method: "POST" });
  }
}
de = new WeakMap(), W = new WeakMap(), U = new WeakMap(), C = new WeakMap(), Ee = new WeakSet(), Ke = function(e, t) {
  if (e === void 0 && t === void 0)
    return r(this, W).headers;
  const s = new Headers(e);
  t !== void 0 && !s.has("Content-Type") && s.set("Content-Type", t);
  for (const [n, o] of r(this, W).headers)
    s.has(n) || s.set(n, o);
  return s;
}, he = new WeakSet(), Oe = function({
  path: e,
  method: t,
  params: s,
  contentType: n,
  body: o,
  extraRequestInit: d
}) {
  const l = new URL(e, r(this, de));
  s !== void 0 && ct(l.searchParams, s);
  const p = {
    method: t,
    body: n === void 0 || typeof o != "string" ? JSON.stringify(o) : o,
    ...d,
    ...r(this, W),
    headers: L(this, Ee, Ke).call(this, d == null ? void 0 : d.headers, n)
  };
  return { url: l, init: p };
}, H = new WeakSet(), ee = async function(e) {
  const { url: t, init: s } = L(this, he, Oe).call(this, e), n = r(this, C) !== void 0 ? je(s, r(this, C)) : null, o = n == null ? void 0 : n();
  let d, l;
  try {
    if (r(this, U) !== void 0)
      return await r(this, U).call(this, t, s);
    d = await fetch(t, s), l = await d.text();
  } catch (b) {
    throw new Ue(
      t.toString(),
      Object.is(b, Ie) ? new He(r(this, C), s) : b
    );
  } finally {
    o == null || o();
  }
  const p = l === "" ? void 0 : JSON.parse(l);
  if (!d.ok)
    throw new Ve(
      d,
      p
    );
  return p;
}, we = new WeakSet(), Ge = async function(e) {
  const { url: t, init: s } = L(this, he, Oe).call(this, e), n = r(this, C) !== void 0 ? je(s, r(this, C)) : null, o = n == null ? void 0 : n();
  let d;
  try {
    if (r(this, U) !== void 0) {
      const l = await r(this, U).call(this, t, s);
      if (!(l instanceof ReadableStream))
        throw new G(
          "Custom HTTP client must return a ReadableStream for streaming requests"
        );
      return l;
    }
    d = await fetch(t, s);
  } catch (l) {
    throw new Ue(
      t.toString(),
      Object.is(l, Ie) ? new He(r(this, C), s) : l
    );
  } finally {
    o == null || o();
  }
  if (!d.ok) {
    const l = await d.text(), p = l === "" ? void 0 : JSON.parse(l);
    throw new Ve(d, p);
  }
  if (!d.body)
    throw new G(
      "Response body is null - server did not return a readable stream"
    );
  return d.body;
};
const Ye = Symbol("<task timeout>");
function Be(a) {
  return function(e) {
    return Object.defineProperty(
      e,
      "waitTask",
      {
        async value(t) {
          return await a.waitForTask(
            await e,
            t
          );
        }
      }
    );
  };
}
const ht = (a) => typeof a == "number" ? a : a.taskUid;
var j, ue, le, te;
class Me {
  constructor(e, t) {
    w(this, j, void 0);
    w(this, ue, void 0);
    w(this, le, void 0);
    w(this, te, void 0);
    S(this, j, e), S(this, ue, (t == null ? void 0 : t.timeout) ?? 5e3), S(this, le, (t == null ? void 0 : t.interval) ?? 50), S(this, te, Be(this));
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#get-one-task} */
  async getTask(e, t) {
    return await r(this, j).get({
      path: `tasks/${e}`,
      extraRequestInit: t
    });
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#get-tasks} */
  async getTasks(e) {
    return await r(this, j).get({ path: "tasks", params: e });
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
  async waitForTask(e, t) {
    const s = ht(e), n = (t == null ? void 0 : t.timeout) ?? r(this, ue), o = (t == null ? void 0 : t.interval) ?? r(this, le), d = n > 0 ? new AbortController() : null, l = d !== null ? setTimeout(() => void d.abort(Ye), n) : void 0;
    try {
      for (; ; ) {
        const p = await this.getTask(s, { signal: d == null ? void 0 : d.signal });
        if (p.status !== "enqueued" && p.status !== "processing")
          return clearTimeout(l), p;
        o > 0 && await new Promise((b) => setTimeout(b, o));
      }
    } catch (p) {
      throw Object.is(p.cause, Ye) ? new it(s, n) : p;
    }
  }
  /**
   * Lazily wait for multiple enqueued tasks to be processed.
   *
   * @remarks
   * In this case {@link WaitOptions.timeout} is the maximum time to wait for any
   * one task, not for all of the tasks to complete.
   */
  async *waitForTasksIter(e, t) {
    for await (const s of e)
      yield await this.waitForTask(s, t);
  }
  /** Wait for multiple enqueued tasks to be processed. */
  async waitForTasks(...e) {
    const t = [];
    for await (const s of this.waitForTasksIter(...e))
      t.push(s);
    return t;
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#cancel-tasks} */
  cancelTasks(e) {
    return r(this, te).call(this, r(this, j).post({ path: "tasks/cancel", params: e }));
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/tasks#delete-tasks} */
  deleteTasks(e) {
    return r(this, te).call(this, r(this, j).delete({ path: "tasks", params: e }));
  }
}
j = new WeakMap(), ue = new WeakMap(), le = new WeakMap(), te = new WeakMap();
function $e(a, e) {
  const t = Be(e);
  return {
    post: (...s) => t(a.post(...s)),
    put: (...s) => t(a.put(...s)),
    patch: (...s) => t(a.patch(...s)),
    delete: (...s) => t(a.delete(...s))
  };
}
var c;
class z {
  /**
   * @param config - Request configuration options
   * @param uid - UID of the index
   * @param primaryKey - Primary Key of the index
   */
  constructor(e, t, s) {
    E(this, "uid");
    E(this, "primaryKey");
    E(this, "createdAt");
    E(this, "updatedAt");
    E(this, "httpRequest");
    E(this, "tasks");
    w(this, c, void 0);
    this.uid = t, this.primaryKey = s, this.httpRequest = new Ce(e), this.tasks = new Me(this.httpRequest, e.defaultWaitOptions), S(this, c, $e(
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
  async search(e, t, s) {
    return await this.httpRequest.post({
      path: `indexes/${this.uid}/search`,
      body: { q: e, ...t },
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
  async searchGet(e, t, s) {
    var d, l, p, b, O, F, q;
    const o = {
      q: e,
      ...t,
      filter: ((k) => {
        if (typeof k == "string")
          return k;
        if (Array.isArray(k))
          throw new G(
            "The filter query parameter should be in string format when using searchGet"
          );
      })(t == null ? void 0 : t.filter),
      sort: (d = t == null ? void 0 : t.sort) == null ? void 0 : d.join(","),
      facets: (l = t == null ? void 0 : t.facets) == null ? void 0 : l.join(","),
      attributesToRetrieve: (p = t == null ? void 0 : t.attributesToRetrieve) == null ? void 0 : p.join(","),
      attributesToCrop: (b = t == null ? void 0 : t.attributesToCrop) == null ? void 0 : b.join(","),
      attributesToHighlight: (O = t == null ? void 0 : t.attributesToHighlight) == null ? void 0 : O.join(","),
      vector: (F = t == null ? void 0 : t.vector) == null ? void 0 : F.join(","),
      attributesToSearchOn: (q = t == null ? void 0 : t.attributesToSearchOn) == null ? void 0 : q.join(",")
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
  async searchForFacetValues(e, t) {
    return await this.httpRequest.post({
      path: `indexes/${this.uid}/facet-search`,
      body: e,
      extraRequestInit: t
    });
  }
  /**
   * Search for similar documents
   *
   * @param params - Parameters used to search for similar documents
   * @returns Promise containing the search response
   */
  async searchSimilarDocuments(e) {
    return await this.httpRequest.post({
      path: `indexes/${this.uid}/similar`,
      body: e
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
    const e = await this.httpRequest.get({
      path: `indexes/${this.uid}`
    });
    return this.primaryKey = e.primaryKey, this.updatedAt = new Date(e.updatedAt), this.createdAt = new Date(e.createdAt), e;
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
  static create(e, t = {}, s) {
    const n = new Ce(s);
    return $e(
      n,
      new Me(n)
    ).post({
      path: "indexes",
      body: { ...t, uid: e }
    });
  }
  /**
   * Update an index.
   *
   * @param data - Data to update
   * @returns Promise to the current Index object with updated information
   */
  update(e) {
    return r(this, c).patch({
      path: `indexes/${this.uid}`,
      body: e
    });
  }
  /**
   * Delete an index.
   *
   * @returns Promise which resolves when index is deleted successfully
   */
  delete() {
    return r(this, c).delete({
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
  async getDocuments(e) {
    const t = `indexes/${this.uid}/documents`;
    return (e == null ? void 0 : e.filter) !== void 0 ? (
      // In case `filter` is provided, use `POST /documents/fetch`
      await this.httpRequest.post({
        path: `${t}/fetch`,
        body: e
      })
    ) : (
      // Else use `GET /documents` method
      await this.httpRequest.get({
        path: t,
        params: e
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
  async getDocument(e, t) {
    const s = Array.isArray(t == null ? void 0 : t.fields) ? t.fields.join() : void 0;
    return await this.httpRequest.get({
      path: `indexes/${this.uid}/documents/${e}`,
      params: { ...t, fields: s }
    });
  }
  /**
   * Add or replace multiples documents to an index
   *
   * @param documents - Array of Document objects to add/replace
   * @param options - Options on document addition
   * @returns Promise containing an EnqueuedTask
   */
  addDocuments(e, t) {
    return r(this, c).post({
      path: `indexes/${this.uid}/documents`,
      params: t,
      body: e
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
  addDocumentsFromString(e, t, s) {
    return r(this, c).post({
      path: `indexes/${this.uid}/documents`,
      body: e,
      params: s,
      contentType: t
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
  addDocumentsInBatches(e, t = 1e3, s) {
    const n = [];
    for (let o = 0; o < e.length; o += t)
      n.push(
        this.addDocuments(e.slice(o, o + t), s)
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
  updateDocuments(e, t) {
    return r(this, c).put({
      path: `indexes/${this.uid}/documents`,
      params: t,
      body: e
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
  updateDocumentsInBatches(e, t = 1e3, s) {
    const n = [];
    for (let o = 0; o < e.length; o += t)
      n.push(
        this.updateDocuments(e.slice(o, o + t), s)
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
  updateDocumentsFromString(e, t, s) {
    return r(this, c).put({
      path: `indexes/${this.uid}/documents`,
      body: e,
      params: s,
      contentType: t
    });
  }
  /**
   * Delete one document
   *
   * @param documentId - Id of Document to delete
   * @returns Promise containing an EnqueuedTask
   */
  deleteDocument(e) {
    return r(this, c).delete({
      path: `indexes/${this.uid}/documents/${e}`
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
  deleteDocuments(e) {
    const s = !Array.isArray(e) && typeof e == "object" ? "documents/delete" : "documents/delete-batch";
    return r(this, c).post({
      path: `indexes/${this.uid}/${s}`,
      body: e
    });
  }
  /**
   * Delete all documents of an index
   *
   * @returns Promise containing an EnqueuedTask
   */
  deleteAllDocuments() {
    return r(this, c).delete({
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
  updateDocumentsByFunction(e) {
    return r(this, c).post({
      path: `indexes/${this.uid}/documents/edit`,
      body: e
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
  updateSettings(e) {
    return r(this, c).patch({
      path: `indexes/${this.uid}/settings`,
      body: e
    });
  }
  /**
   * Reset settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSettings() {
    return r(this, c).delete({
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
  updatePagination(e) {
    return r(this, c).patch({
      path: `indexes/${this.uid}/settings/pagination`,
      body: e
    });
  }
  /**
   * Reset the pagination settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetPagination() {
    return r(this, c).delete({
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
  updateSynonyms(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/synonyms`,
      body: e
    });
  }
  /**
   * Reset the synonym list to be empty again
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSynonyms() {
    return r(this, c).delete({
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
  updateStopWords(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/stop-words`,
      body: e
    });
  }
  /**
   * Reset the stop-words list to be empty again
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetStopWords() {
    return r(this, c).delete({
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
  updateRankingRules(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/ranking-rules`,
      body: e
    });
  }
  /**
   * Reset the ranking rules list to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetRankingRules() {
    return r(this, c).delete({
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
  updateDistinctAttribute(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/distinct-attribute`,
      body: e
    });
  }
  /**
   * Reset the distinct-attribute.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetDistinctAttribute() {
    return r(this, c).delete({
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
  updateFilterableAttributes(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/filterable-attributes`,
      body: e
    });
  }
  /**
   * Reset the filterable-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetFilterableAttributes() {
    return r(this, c).delete({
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
  updateSortableAttributes(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/sortable-attributes`,
      body: e
    });
  }
  /**
   * Reset the sortable-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSortableAttributes() {
    return r(this, c).delete({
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
  updateSearchableAttributes(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/searchable-attributes`,
      body: e
    });
  }
  /**
   * Reset the searchable-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSearchableAttributes() {
    return r(this, c).delete({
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
  updateDisplayedAttributes(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/displayed-attributes`,
      body: e
    });
  }
  /**
   * Reset the displayed-attributes.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetDisplayedAttributes() {
    return r(this, c).delete({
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
  updateTypoTolerance(e) {
    return r(this, c).patch({
      path: `indexes/${this.uid}/settings/typo-tolerance`,
      body: e
    });
  }
  /**
   * Reset the typo tolerance settings.
   *
   * @returns Promise containing object of the enqueued update
   */
  resetTypoTolerance() {
    return r(this, c).delete({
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
  updateFaceting(e) {
    return r(this, c).patch({
      path: `indexes/${this.uid}/settings/faceting`,
      body: e
    });
  }
  /**
   * Reset the faceting settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetFaceting() {
    return r(this, c).delete({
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
  updateSeparatorTokens(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/separator-tokens`,
      body: e
    });
  }
  /**
   * Reset the separator tokens list to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSeparatorTokens() {
    return r(this, c).delete({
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
  updateNonSeparatorTokens(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/non-separator-tokens`,
      body: e
    });
  }
  /**
   * Reset the non-separator tokens list to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetNonSeparatorTokens() {
    return r(this, c).delete({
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
  updateDictionary(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/dictionary`,
      body: e
    });
  }
  /**
   * Reset the dictionary settings to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetDictionary() {
    return r(this, c).delete({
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
  updateProximityPrecision(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/proximity-precision`,
      body: e
    });
  }
  /**
   * Reset the proximity precision settings to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetProximityPrecision() {
    return r(this, c).delete({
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
  updateEmbedders(e) {
    return r(this, c).patch({
      path: `indexes/${this.uid}/settings/embedders`,
      body: e
    });
  }
  /**
   * Reset the embedders settings to its default value
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetEmbedders() {
    return r(this, c).delete({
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
  updateSearchCutoffMs(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/search-cutoff-ms`,
      body: e
    });
  }
  /**
   * Reset the SearchCutoffMs settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetSearchCutoffMs() {
    return r(this, c).delete({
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
  updateLocalizedAttributes(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/localized-attributes`,
      body: e
    });
  }
  /**
   * Reset the localized attributes settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetLocalizedAttributes() {
    return r(this, c).delete({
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
  updateFacetSearch(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/facet-search`,
      body: e
    });
  }
  /**
   * Reset the facet search settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetFacetSearch() {
    return r(this, c).delete({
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
  updatePrefixSearch(e) {
    return r(this, c).put({
      path: `indexes/${this.uid}/settings/prefix-search`,
      body: e
    });
  }
  /**
   * Reset the prefix search settings.
   *
   * @returns Promise containing an EnqueuedTask
   */
  resetPrefixSearch() {
    return r(this, c).delete({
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
  updateChat(e) {
    return r(this, c).patch({
      path: `indexes/${this.uid}/settings/chat`,
      body: e
    });
  }
}
c = new WeakMap();
var se;
class ut {
  constructor(e) {
    w(this, se, void 0);
    S(this, se, e);
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/batches#get-one-batch} */
  async getBatch(e) {
    return await r(this, se).get({ path: `batches/${e}` });
  }
  /** {@link https://www.meilisearch.com/docs/reference/api/batches#get-batches} */
  async getBatches(e) {
    return await r(this, se).get({ path: "batches", params: e });
  }
}
se = new WeakMap();
var Y, K;
class lt {
  constructor(e, t) {
    w(this, Y, void 0);
    w(this, K, void 0);
    S(this, Y, e), S(this, K, t);
  }
  /**
   * Get the settings of a chat workspace.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#get-chat-workspace-settings}
   */
  async get() {
    return await r(this, Y).get({
      path: `chats/${r(this, K)}/settings`
    });
  }
  /**
   * Update the settings of a chat workspace.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#update-chat-workspace-settings}
   */
  async update(e) {
    return await r(this, Y).patch({
      path: `chats/${r(this, K)}/settings`,
      body: e
    });
  }
  /**
   * Reset the settings of a chat workspace.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#reset-chat-workspace-settings}
   */
  async reset() {
    await r(this, Y).delete({
      path: `chats/${r(this, K)}/settings`
    });
  }
  /**
   * Create a chat completion using an OpenAI-compatible interface.
   *
   * @experimental
   * @see {@link https://www.meilisearch.com/docs/reference/api/chats#chat-completions}
   */
  async streamCompletion(e) {
    if (!e.stream)
      throw new Error("The SDK only supports streaming");
    return await r(this, Y).postStream({
      path: `chats/${r(this, K)}/chat/completions`,
      body: e
    });
  }
}
Y = new WeakMap(), K = new WeakMap();
var _e, pe, X;
class _t {
  /**
   * Creates new MeiliSearch instance
   *
   * @param config - Configuration object
   */
  constructor(e) {
    E(this, "config");
    E(this, "httpRequest");
    w(this, _e, void 0);
    w(this, pe, void 0);
    w(this, X, void 0);
    this.config = e, this.httpRequest = new Ce(e), S(this, _e, new Me(
      this.httpRequest,
      e.defaultWaitOptions
    )), S(this, pe, new ut(this.httpRequest)), S(this, X, $e(
      this.httpRequest,
      this.tasks
    ));
  }
  get tasks() {
    return r(this, _e);
  }
  get batches() {
    return r(this, pe);
  }
  /**
   * Return an Index instance
   *
   * @param indexUid - The index UID
   * @returns Instance of Index
   */
  index(e) {
    return new z(this.config, e);
  }
  /**
   * Gather information about an index by calling MeiliSearch and return an
   * Index instance with the gathered information
   *
   * @param indexUid - The index UID
   * @returns Promise returning Index instance
   */
  async getIndex(e) {
    return new z(this.config, e).fetchInfo();
  }
  /**
   * Gather information about an index by calling MeiliSearch and return the raw
   * JSON response
   *
   * @param indexUid - The index UID
   * @returns Promise returning index information
   */
  async getRawIndex(e) {
    return new z(this.config, e).getRawInfo();
  }
  /**
   * Get all the indexes as Index instances.
   *
   * @param parameters - Parameters to browse the indexes
   * @returns Promise returning array of raw index information
   */
  async getIndexes(e) {
    const t = await this.getRawIndexes(e), s = t.results.map(
      (n) => new z(this.config, n.uid, n.primaryKey)
    );
    return { ...t, results: s };
  }
  /**
   * Get all the indexes in their raw value (no Index instances).
   *
   * @param parameters - Parameters to browse the indexes
   * @returns Promise returning array of raw index information
   */
  async getRawIndexes(e) {
    return await this.httpRequest.get({
      path: "indexes",
      params: e
    });
  }
  /**
   * Create a new index
   *
   * @param uid - The index UID
   * @param options - Index options
   * @returns Promise returning Index instance
   */
  createIndex(e, t) {
    return z.create(e, t, this.config);
  }
  /**
   * Update an index
   *
   * @param uid - The index UID
   * @param options - Index options to update
   * @returns Promise returning Index instance after updating
   */
  updateIndex(e, t) {
    return new z(this.config, e).update(t);
  }
  /**
   * Delete an index
   *
   * @param uid - The index UID
   * @returns Promise which resolves when index is deleted successfully
   */
  deleteIndex(e) {
    return new z(this.config, e).delete();
  }
  /**
   * Deletes an index if it already exists.
   *
   * @param uid - The index UID
   * @returns Promise which resolves to true when index exists and is deleted
   *   successfully, otherwise false if it does not exist
   */
  async deleteIndexIfExists(e) {
    var t;
    try {
      return await this.deleteIndex(e), !0;
    } catch (s) {
      if (((t = s == null ? void 0 : s.cause) == null ? void 0 : t.code) === st.INDEX_NOT_FOUND)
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
  swapIndexes(e) {
    return r(this, X).post({
      path: "swap-indexes",
      body: e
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
  async multiSearch(e, t) {
    return await this.httpRequest.post({
      path: "multi-search",
      body: e,
      extraRequestInit: t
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
  chat(e) {
    return new lt(this.httpRequest, e);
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
  async getWebhook(e) {
    return await this.httpRequest.get({ path: `webhooks/${e}` });
  }
  /**
   * Create a webhook
   *
   * @param webhook - Webhook to create
   * @returns Promise returning the created webhook
   */
  async createWebhook(e) {
    return await this.httpRequest.post({ path: "webhooks", body: e });
  }
  /**
   * Update a webhook
   *
   * @param uuid - Webhook UUID
   * @param webhook - Webhook to update
   * @returns Promise returning the updated webhook
   */
  async updateWebhook(e, t) {
    return await this.httpRequest.patch({
      path: `webhooks/${e}`,
      body: t
    });
  }
  /**
   * Delete a webhook
   *
   * @param uuid - Webhook UUID
   * @returns Promise returning void
   */
  async deleteWebhook(e) {
    await this.httpRequest.delete({ path: `webhooks/${e}` });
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
  async updateNetwork(e) {
    return await this.httpRequest.patch({ path: "network", body: e });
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
  async getKeys(e) {
    const t = await this.httpRequest.get({
      path: "keys",
      params: e
    });
    return t.results = t.results.map((s) => ({
      ...s,
      createdAt: new Date(s.createdAt),
      updatedAt: new Date(s.updatedAt)
    })), t;
  }
  /**
   * Get one API key
   *
   * @param keyOrUid - Key or uid of the API key
   * @returns Promise returning a key
   */
  async getKey(e) {
    return await this.httpRequest.get({
      path: `keys/${e}`
    });
  }
  /**
   * Create one API key
   *
   * @param options - Key options
   * @returns Promise returning a key
   */
  async createKey(e) {
    return await this.httpRequest.post({
      path: "keys",
      body: e
    });
  }
  /**
   * Update one API key
   *
   * @param keyOrUid - Key
   * @param options - Key options
   * @returns Promise returning a key
   */
  async updateKey(e, t) {
    return await this.httpRequest.patch({
      path: `keys/${e}`,
      body: t
    });
  }
  /**
   * Delete one API key
   *
   * @param keyOrUid - Key
   * @returns
   */
  async deleteKey(e) {
    await this.httpRequest.delete({ path: `keys/${e}` });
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
      const { status: e } = await this.health();
      return e === "available";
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
    return r(this, X).post({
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
    return r(this, X).post({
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
  async updateExperimentalFeatures(e) {
    return await this.httpRequest.patch({
      path: "experimental-features",
      body: e
    });
  }
}
_e = new WeakMap(), pe = new WeakMap(), X = new WeakMap();
class pt {
  constructor(e) {
    E(this, "client");
    E(this, "options");
    this.options = {
      placeholder: "Search...",
      limit: 10,
      perPage: 10,
      fuzzy: !0,
      filters: "",
      sort: "",
      mockData: e.mockData !== !1,
      // 开发测试阶段默认禁用模拟数据
      ...e
    }, console.log("🔧 SearchService构造函数配置:", {
      host: this.options.host,
      apiKey: this.options.apiKey ? "***REDACTED***" : "未提供",
      indexName: this.options.indexName,
      mockData: this.options.mockData,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }), this.client = new _t({
      host: this.options.host,
      apiKey: this.options.apiKey
    }), console.log("✅ MeiliSearch客户端创建成功:", this.client);
  }
  async search(e, t = 1) {
    if (console.log("🔍 执行搜索:", {
      query: e,
      page: t,
      mockData: this.options.mockData,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }), !e.trim())
      return console.log("📭 空查询，返回空结果"), {
        hits: [],
        query: "",
        processingTimeMs: 0,
        limit: this.options.perPage || this.options.limit,
        offset: 0,
        estimatedTotalHits: 0
      };
    if (this.options.mockData)
      return console.log("🎭 使用模拟数据模式"), this.getMockSearchResults(e, t);
    try {
      console.log("🌐 连接到真实Meilisearch服务器:", {
        host: this.options.host,
        indexName: this.options.indexName,
        query: e,
        page: t,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      const s = this.client.index(this.options.indexName);
      console.log("📋 获取索引对象:", this.options.indexName);
      const n = {
        limit: this.options.perPage || this.options.limit,
        offset: (t - 1) * (this.options.perPage || this.options.limit),
        matchingStrategy: this.options.fuzzy ? "all" : "last"
      };
      this.options.filters && (n.filter = this.options.filters, console.log("🔍 添加过滤条件:", this.options.filters)), this.options.sort && (n.sort = [this.options.sort], console.log("🔄 添加排序条件:", this.options.sort)), console.log("📤 发送搜索请求:", {
        query: e,
        searchParams: n,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      const o = await s.search(e, n);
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
        query: e,
        host: this.options.host,
        indexName: this.options.indexName,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }), s;
    }
  }
  // 获取模拟搜索结果
  getMockSearchResults(e, t = 1) {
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
    if (e) {
      const p = e.toLowerCase();
      n = s.filter(
        (b) => b.title.toLowerCase().includes(p) || b.body && b.body.toLowerCase().includes(p) || b.tags && b.tags.some((O) => O.toLowerCase().includes(p))
      );
    }
    const o = this.options.perPage || this.options.limit, d = (t - 1) * o;
    return {
      hits: n.slice(d, d + o),
      query: e,
      processingTimeMs: Math.floor(Math.random() * 100),
      limit: o,
      offset: d,
      estimatedTotalHits: n.length
    };
  }
  debounce(e, t = 300) {
    let s = null;
    return (...n) => (s && clearTimeout(s), new Promise((o) => {
      typeof window < "u" ? s = window.setTimeout(() => {
        o(e(...n));
      }, t) : o(e(...n));
    }));
  }
}
const mt = `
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
`, gt = (a = "meili-search-widget-styles") => {
  if (!document.getElementById(a)) {
    const e = document.createElement("style");
    e.id = a, e.textContent = mt, document.head.appendChild(e);
  }
}, It = ({
  host: a,
  apiKey: e,
  indexName: t,
  placeholder: s,
  limit: n = 10,
  perPage: o = 10,
  fuzzy: d = !0,
  filters: l = "",
  sort: p = "",
  mockData: b = !1,
  // 开发测试阶段默认禁用模拟数据
  className: O = "",
  onResult: F,
  onSelect: q,
  ariaLabel: k,
  lang: me = "en",
  translations: f,
  noResultsText: ie,
  loadMoreText: Te,
  loadMoreAria: Se,
  searchingText: ye,
  errorText: Ae,
  // Analytics props
  analytics: R = !0,
  enableAnalytics: Re,
  analyticsEndpoint: ve,
  onSearch: xe,
  onClickResult: re
}) => {
  const [M, ge] = ne(""), [y, $] = ne([]), [B, J] = ne(!1), [P, Q] = ne(null), [N, A] = ne(-1), V = fe(null), i = fe(null), h = fe(null), g = fe(null), x = {
    enabled: (typeof R == "boolean" ? R : (R == null ? void 0 : R.enabled) ?? !0) && Re !== !1,
    endpoint: ve || (typeof R == "object" ? R.endpoint : void 0),
    onSearch: xe || (typeof R == "object" ? R.onSearch : void 0),
    onClickResult: re || (typeof R == "object" ? R.onClickResult : void 0)
  }, Z = {
    en: {
      placeholder: "Search...",
      noResults: "No results found",
      loadMore: "Load More",
      loadMoreAria: "Load more results",
      searching: "Searching...",
      error: "An error occurred during search",
      ariaLabel: "Search"
    },
    zh: {
      placeholder: "搜索...",
      noResults: "没有找到结果",
      loadMore: "加载更多",
      loadMoreAria: "加载更多结果",
      searching: "搜索中...",
      error: "搜索过程中发生错误",
      ariaLabel: "搜索"
    }
  }, m = Z[me] || Z.en, v = {
    placeholder: s || (f == null ? void 0 : f.placeholder) || m.placeholder,
    noResults: ie || (f == null ? void 0 : f.noResults) || m.noResults,
    loadMore: Te || (f == null ? void 0 : f.loadMore) || m.loadMore,
    loadMoreAria: Se || (f == null ? void 0 : f.loadMoreAria) || m.loadMoreAria,
    searching: ye || (f == null ? void 0 : f.searching) || m.searching,
    error: Ae || (f == null ? void 0 : f.error) || m.error,
    ariaLabel: k || (f == null ? void 0 : f.ariaLabel) || m.ariaLabel
  };
  be(() => {
    console.log("🔍 初始化SearchService配置:", {
      host: a,
      apiKey: e ? "***REDACTED***" : "未提供",
      indexName: t,
      limit: n,
      perPage: o,
      fuzzy: d,
      filters: l,
      sort: p,
      mockData: b !== !1
      // 开发测试阶段默认禁用模拟数据
    }), V.current = new pt({
      host: a,
      apiKey: e,
      indexName: t,
      limit: n,
      perPage: o,
      fuzzy: d,
      filters: l,
      sort: p,
      mockData: b !== !1
      // 开发测试阶段默认禁用模拟数据
    }), console.log("✅ SearchService初始化完成:", V.current);
  }, [a, e, t, n, o, d, l, p, b]), be(() => {
    const _ = (u) => {
      h.current && !h.current.contains(u.target) && ($([]), A(-1));
    };
    if (typeof window < "u")
      return document.addEventListener("mousedown", _), () => {
        document.removeEventListener("mousedown", _);
      };
  }, []), be(() => {
    typeof window < "u" && gt();
  }, []), be(() => {
    if (console.log("🔄 防抖搜索效果触发，查询:", M), !M.trim()) {
      console.log("📭 空查询，清空结果"), $([]), Q(null), A(-1);
      return;
    }
    return i.current && (console.log("⏳ 清除之前的搜索定时器:", i.current), clearTimeout(i.current)), typeof window < "u" && (i.current = window.setTimeout(async () => {
      console.log("🚀 执行搜索:", M), await ae(M);
    }, 200), console.log("⏰ 设置新的搜索定时器:", i.current)), () => {
      i.current && typeof window < "u" && (console.log("🧹 清理搜索定时器:", i.current), clearTimeout(i.current));
    };
  }, [M, t, o, d, l, p, b]);
  const ae = async (_) => {
    if (!V.current) {
      console.error("❌ SearchService未初始化");
      return;
    }
    console.log("🔍 开始执行搜索:", {
      query: _,
      page: 1,
      searchService: V.current
    });
    try {
      J(!0), Q(null), console.log("📤 发送搜索请求:", {
        query: _,
        indexName: t,
        host: a,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      const u = await V.current.search(_);
      console.log("📥 收到搜索响应:", {
        hits: u.hits.length,
        estimatedTotalHits: u.estimatedTotalHits,
        processingTimeMs: u.processingTimeMs,
        query: u.query,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }), u.hits.length > 0 && console.log("📋 搜索结果示例:", u.hits[0]), $(u.hits), A(-1), Ne("search", {
        query: _,
        resultsCount: u.hits.length,
        totalResults: u.estimatedTotalHits,
        processingTimeMs: u.processingTimeMs,
        page: 1,
        filters: l,
        sort: p
      }), F && F(u);
    } catch (u) {
      console.error("❌ 搜索失败:", {
        error: u,
        message: u.message,
        stack: u.stack,
        query: _,
        indexName: t,
        host: a,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      let T = "搜索过程中发生错误，请稍后重试。";
      (u.message.includes("无法连接到Meilisearch服务器") || u.message.includes("Failed to fetch") || u.message.includes("ERR_CONNECTION_REFUSED") || u.message.includes("NetworkError")) && (T = "无法连接到搜索服务器。请检查服务器是否正在运行。"), Q(T), $([]), A(-1), Ne("searchError", {
        query: _,
        error: u.message,
        filters: l,
        sort: p,
        host: a,
        indexName: t
      });
    } finally {
      J(!1), console.log("✅ 搜索完成，加载状态已重置");
    }
  }, De = (_) => {
    ge(_.target.value);
  }, ze = (_) => {
    var u;
    switch (_.key) {
      case "ArrowDown":
        _.preventDefault(), A(
          (T) => T < y.length - 1 ? T + 1 : T
        );
        break;
      case "ArrowUp":
        _.preventDefault(), A((T) => T > 0 ? T - 1 : -1);
        break;
      case "Home":
        _.preventDefault(), A(0);
        break;
      case "End":
        _.preventDefault(), A(y.length - 1);
        break;
      case "Enter":
        _.preventDefault(), N >= 0 && y[N] && Pe(y[N]);
        break;
      case "Escape":
        _.preventDefault(), $([]), A(-1), (u = g.current) == null || u.blur();
        break;
    }
  }, Pe = (_) => {
    var u;
    q && q(_), $([]), A(-1), ge(""), (u = g.current) == null || u.blur();
  }, Ne = (_, u) => {
    if (!x.enabled)
      return;
    const T = `on${_.charAt(0).toUpperCase() + _.slice(1)}`;
    T === "onSearch" && typeof x.onSearch == "function" ? x.onSearch(u) : T === "onClickResult" && typeof x.onClickResult == "function" && x.onClickResult(u), x.endpoint && We(_, u);
  }, We = async (_, u) => {
    try {
      await fetch(x.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          event: _,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          indexName: t,
          apiKey: e,
          data: u
        })
      });
    } catch (T) {
      console.warn("Failed to send analytics data:", T);
    }
  }, Xe = (_) => {
    Ne("clickResult", {
      query: M,
      result: _,
      resultIndex: N,
      totalResults: y.length
    }), Pe(_);
  };
  return /* @__PURE__ */ D.jsxs("div", { className: `meili-search-widget ${O}`, ref: h, children: [
    /* @__PURE__ */ D.jsxs("div", { className: "meili-search-input-wrapper", children: [
      /* @__PURE__ */ D.jsx("span", { className: "meili-search-icon", children: /* @__PURE__ */ D.jsxs(
        "svg",
        {
          width: "24",
          height: "24",
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          children: [
            /* @__PURE__ */ D.jsx(
              "circle",
              {
                cx: "10",
                cy: "10",
                r: "8",
                stroke: "currentColor",
                strokeWidth: "2"
              }
            ),
            /* @__PURE__ */ D.jsx(
              "path",
              {
                d: "M20.5 20.5L16 16",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round"
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ D.jsx(
        "input",
        {
          ref: g,
          type: "text",
          className: "meili-search-input",
          placeholder: v.placeholder,
          value: M,
          onChange: De,
          onKeyDown: ze,
          autoComplete: "off",
          role: "combobox",
          "aria-autocomplete": "list",
          "aria-haspopup": "listbox",
          "aria-expanded": y.length > 0 || B || P ? "true" : "false",
          "aria-label": v.ariaLabel,
          "aria-activedescendant": N >= 0 ? `meili-result-${N}` : "",
          "aria-controls": "meili-results"
        }
      )
    ] }),
    (y.length > 0 || B || P) && /* @__PURE__ */ D.jsxs(
      "div",
      {
        className: "meili-search-results",
        role: "listbox",
        "aria-label": `${v.ariaLabel} results`,
        id: "meili-results",
        "aria-live": "polite",
        children: [
          B && /* @__PURE__ */ D.jsx("div", { className: "meili-search-loading", role: "status", children: v.searching }),
          P && /* @__PURE__ */ D.jsx(
            "div",
            {
              className: "meili-search-no-results",
              role: "alert",
              "aria-live": "assertive",
              children: P || v.error
            }
          ),
          !B && !P && y.length === 0 && /* @__PURE__ */ D.jsx("div", { className: "meili-search-no-results", role: "status", children: v.noResults }),
          !B && !P && y.length > 0 && y.map((_, u) => {
            const T = _.title || _.name || JSON.stringify(_).substring(0, 50);
            return /* @__PURE__ */ D.jsx(
              "div",
              {
                className: `meili-search-result-item ${u === N ? "selected" : ""}`,
                onClick: () => Xe(_),
                onMouseEnter: () => A(u),
                role: "option",
                "aria-selected": u === N ? "true" : "false",
                id: `meili-result-${u}`,
                tabIndex: -1,
                children: T
              },
              _.id || u
            );
          })
        ]
      }
    )
  ] });
};
export {
  It as default
};
