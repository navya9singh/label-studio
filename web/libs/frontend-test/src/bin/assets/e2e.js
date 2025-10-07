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
Object.defineProperty(exports, "__esModule", { value: true });
var feature_flags_1 = require("../../feature-flags");
require("@heartex/ls-test/cypress/support/e2e");
before(function () {
    cy.window().then(function (win) {
        var _a;
        Object.assign(win, {
            APP_SETTINGS: __assign(__assign({}, ((_a = win.APP_SETTINGS) !== null && _a !== void 0 ? _a : {})), { feature_flags: feature_flags_1.CURRENT_FLAGS }),
        });
        cy.log("Default Feature Flags set");
        cy.log(JSON.stringify(win.APP_SETTINGS.feature_flags, null, "  "));
    });
});
