import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cnm } from "../../utils/utils";
import styles from "./typography.module.scss";
// Size constants
const SIZES = {
    LARGE: "large",
    MEDIUM: "medium",
    SMALL: "small",
    SMALLER: "smaller",
    SMALLEST: "smallest",
};
const config = {
    display: {
        tag: { [SIZES.LARGE]: "h1", [SIZES.MEDIUM]: "h1", [SIZES.SMALL]: "h1" },
    },
    headline: {
        tag: { [SIZES.LARGE]: "h2", [SIZES.MEDIUM]: "h2", [SIZES.SMALL]: "h2" },
    },
    title: {
        tag: { [SIZES.LARGE]: "h3", [SIZES.MEDIUM]: "h4", [SIZES.SMALL]: "h5" },
    },
    label: {
        tag: { [SIZES.MEDIUM]: "p", [SIZES.SMALL]: "p", [SIZES.SMALLER]: "p", [SIZES.SMALLEST]: "p" },
    },
    body: {
        tag: { [SIZES.MEDIUM]: "p", [SIZES.SMALL]: "p", [SIZES.SMALLER]: "p", [SIZES.SMALLEST]: "p" },
    },
};
const DEFAULT_TAG = "p";
const DEFAULT_CLASS = "typography-body-medium";
const Typography = forwardRef(({ variant = "body", size = SIZES.MEDIUM, as, className, children, fontStyle = "normal", style, ...rest }, ref) => {
    const variantConfig = config[variant];
    const tagMap = variantConfig?.tag;
    const tag = tagMap && size in tagMap ? tagMap[size] : DEFAULT_TAG;
    const isValid = variant in config && tagMap && size in tagMap;
    const baseClass = isValid ? `typography-${variant}-${size}` : DEFAULT_CLASS;
    const Tag = (as || tag);
    return (_jsx(Tag, { ref: ref, className: cnm(styles[baseClass], fontStyle === "italic" && "italic", className), style: style, ...rest, children: children }));
});
Typography.displayName = "Typography";
export { Typography, SIZES };
//# sourceMappingURL=typography.js.map