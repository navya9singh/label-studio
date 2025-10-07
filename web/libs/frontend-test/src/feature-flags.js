"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FF_LSDV_4930 = exports.FF_LSDV_3009 = exports.FF_LSDV_4583_6 = exports.FF_LSDV_4583 = exports.FF_LSDV_3028 = exports.FF_DEV_4174 = exports.FF_DEV_3793 = exports.FF_DEV_3391 = exports.FF_DEV_3377 = exports.FF_DEV_3077 = exports.FF_DEV_3034 = exports.FF_DEV_2918 = exports.FF_DEV_2755 = exports.FF_DEV_2671 = exports.FF_DEV_2669 = exports.FF_DEV_1536 = exports.FF_DEV_1442 = exports.FF_DEV_1284 = void 0;
exports.isFF = isFF;
/**
 * Fixing "Auto Detect" tool undo functionality and bugs with skipNextUndoState.
 * @link https://app.launchdarkly.com/default/production/features/fflag_fix_front_dev_1284_auto_detect_undo_281022_short
 */
exports.FF_DEV_1284 = "fflag_fix_front_dev_1284_auto_detect_undo_281022_short";
exports.FF_DEV_1442 = "ff_front_dev_1442_unselect_shape_on_click_outside_080622_short";
// User labels for Taxonomy
exports.FF_DEV_1536 = "ff_front_dev_1536_taxonomy_user_labels_150222_long";
exports.FF_DEV_2669 = "ff_front_dev_2669_paragraph_author_filter_210622_short";
// Change the rotate tool from bbox
exports.FF_DEV_2671 = "ff_front_dev_2671_anchor_rotate_bbox_010722_short";
exports.FF_DEV_2755 = "fflag_feat_dev_2755_regions_list_grouped_by_labels_with_ordered_collapse_short";
/**
 * Creating separated regions if selection includes hidden phrases
 * @see FF_DEV_2669 (allows filtering)
 * @link https://app.launchdarkly.com/default/production/features/fflag_fix_front_dev_2918_labeling_filtered_paragraphs_250822_short
 */
exports.FF_DEV_2918 = "fflag_fix_front_dev_2918_labeling_filtered_paragraphs_250822_short";
exports.FF_DEV_3034 = "fflag-feat-dev-3034-comments-with-drafts-short";
exports.FF_DEV_3077 = "fflag_feat_front_dev_3077_repeater_tag_loading_performance_short";
/**
 * Correction of image and stage size. It also affects the zoom position restrictions.
 * @link https://app.launchdarkly.com/default/production/features/fflag_fix_front_dev_3377_image_regions_shift_on_resize_280922_short
 */
exports.FF_DEV_3377 = "fflag_fix_front_dev_3377_image_regions_shift_on_resize_280922_short";
// Refactoring to use separate trees for every annotation to allow real annotations in View All
exports.FF_DEV_3391 = "fflag_fix_front_dev_3391_interactive_view_all";
// Use only relative coords internally to improve performance and reduce bugs
exports.FF_DEV_3793 = "fflag_fix_front_dev_3793_relative_coords_short";
/**
 * Label stream ablation experiment for solving overlap issue
 * @link https://app.launchdarkly.com/default/production/features/fflag_fix_back_dev_4174_overlap_issue_experiments_10012023_short
 */
exports.FF_DEV_4174 = "fflag_fix_back_dev_4174_overlap_issue_experiments_10012023_short";
/**
 * Default Audio v3 to use multichannel mode if the track has 2 or more channels.
 * @link https://app.launchdarkly.com/default/production/features/fflag_feat_front_lsdv_3028_audio_v3_multichannel_default_17022023_short
 *
 */
exports.FF_LSDV_3028 = "fflag_feat_front_lsdv_3028_audio_v3_multichannel_default_17022023_short";
/**
 * Multi-image segmentation support via `valueList`
 */
exports.FF_LSDV_4583 = "feat_front_lsdv_4583_multi_image_segmentation_short";
/**
 * Enables new way of preloading/cacheing images
 */
exports.FF_LSDV_4583_6 = "fflag_feat_front_lsdv_4583_6_images_preloading_short";
/**
 * Removing interrupting from the draft saving
 *
 * Without this flag we have a situation when changes in history leading to the empty results break functionality of adding comments and make the draft saving process indicator stay forever.
 * @link https://app.launchdarkly.com/default/production/features/fflag_fix_font_lsdv_3009_draft_saving_stuck_130223_short
 */
exports.FF_LSDV_3009 = "fflag_fix_font_lsdv_3009_draft_saving_stuck_130223_short";
/**
 * Fixing issues related to selection tool functional (selecting hidden regions, onClick in Konva, interaction with regions inside selection area)
 *
 * @link https://app.launchdarkly.com/default/production/features/fflag_fix_front_lsdv_4930_selection_tool_fixes_240423_short
 */
exports.FF_LSDV_4930 = "fflag_fix_front_lsdv_4930_selection_tool_fixes_240423_short";
Object.assign(window, {
    APP_SETTINGS: __assign(__assign({}, ((_a = window.APP_SETTINGS) !== null && _a !== void 0 ? _a : {})), { feature_flags: __assign(__assign({}, ((_c = (_b = window.APP_SETTINGS) === null || _b === void 0 ? void 0 : _b.feature_flags) !== null && _c !== void 0 ? _c : {})), ((_d = window.__FEATURE_FLAGS__) !== null && _d !== void 0 ? _d : {})) }),
});
function getFeatureFlags() {
    var _a, _b;
    return __assign({}, ((_b = (_a = window.APP_SETTINGS) === null || _a === void 0 ? void 0 : _a.feature_flags) !== null && _b !== void 0 ? _b : {}));
}
function isFF(id) {
    var _a;
    var featureFlags = getFeatureFlags();
    if (id in featureFlags) {
        return featureFlags[id] === true;
    }
    return ((_a = window.APP_SETTINGS) === null || _a === void 0 ? void 0 : _a.feature_flags_default_value) === true;
}
Object.assign(window, { getFeatureFlags: getFeatureFlags, isFF: isFF });
