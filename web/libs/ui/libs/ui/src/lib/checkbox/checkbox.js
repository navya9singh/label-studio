import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import { clsx } from "clsx";
import styles from "./checkbox.module.scss";
export const Checkbox = ({ checked, indeterminate, style, onChange, children, checkboxClassName, ariaLabel, ...props }) => {
    const checkboxRef = useRef();
    useEffect(() => {
        if (checkboxRef.current) {
            checkboxRef.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);
    const checkboxContent = (_jsxs("span", { className: clsx(styles.checkbox__box, { [styles.checkbox__box_checked]: checked }), children: [_jsx("input", { ...props, ref: checkboxRef, checked: !!checked, className: clsx(styles.checkbox__input, checkboxClassName), type: "checkbox", onChange: onChange, "aria-checked": indeterminate ? "mixed" : !!checked, "aria-label": ariaLabel ?? (typeof children === "string" ? children : "") }), _jsx("span", { className: clsx(styles.checkbox__check, {
                    [styles.checkbox__check_checked]: checked,
                    [styles.checkbox__check_indeterminate]: indeterminate,
                }) })] }));
    return (_jsx("div", { className: clsx(styles.checkbox, { [styles.checkbox_disabled]: props.disabled }, props.className), style: style, children: children ? (_jsxs("label", { className: styles.checkbox__label, children: [checkboxContent, " ", children] })) : (checkboxContent) }));
};
export default Checkbox;
//# sourceMappingURL=checkbox.js.map