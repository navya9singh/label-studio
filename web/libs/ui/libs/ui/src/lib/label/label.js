import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import clsx from "clsx";
import styles from "./label.module.scss";
export const Label = ({ text, children, required, placement = "left", className, description, size = "small", style: inlineStyle, simple, flat, }) => {
    const TagName = simple ? "div" : "label";
    return (_jsxs(TagName, { style: inlineStyle, "data-required": required, className: clsx(styles.label, className, {
            [styles.label_size_small]: size === "small",
            [styles.label_size_large]: size === "large",
            [styles.label_flat]: flat,
            [styles.label_placement_left]: placement === "left",
            [styles.label_placement_right]: placement === "right",
            [styles.label_withDescription]: !!description,
            [styles.label_empty]: !children,
        }), children: [_jsx("span", { className: clsx(styles.label__text), children: _jsxs("span", { className: clsx(styles.label__content), children: [text, description && _jsx("span", { className: clsx(styles.label__description), children: description })] }) }), _jsx("span", { className: clsx(styles.label__field), children: children })] }));
};
//# sourceMappingURL=label.js.map