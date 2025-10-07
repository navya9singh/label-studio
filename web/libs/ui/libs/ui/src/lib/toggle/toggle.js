import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useCallback, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { Label } from "@humansignal/ui";
import styles from "./toggle.module.scss";
export const Toggle = forwardRef(({ className, label, labelProps, description, checked, defaultChecked, onChange, required, style, alwaysBlue, ...props }, ref) => {
    const initialChecked = useMemo(() => defaultChecked ?? checked ?? false, [defaultChecked, checked]);
    const [isChecked, setIsChecked] = useState(defaultChecked ?? checked ?? false);
    useEffect(() => {
        setIsChecked(initialChecked);
    }, [initialChecked]);
    const onChangeHandler = useCallback((e) => {
        if (typeof checked === "undefined") {
            setIsChecked(e.target.checked);
        }
        onChange?.(e);
    }, [onChange, checked]);
    const formField = (_jsxs("div", { className: clsx(styles.toggle, {
            [styles.toggle_disabled]: props.disabled,
            [styles.toggle_checked]: isChecked,
            [styles.toggle_alwaysBlue]: alwaysBlue,
        }, className), style: style, children: [_jsx("input", { ...props, ref: ref, className: clsx(styles.toggle__input), type: "checkbox", checked: isChecked, onChange: onChangeHandler }), _jsx("span", { className: clsx(styles.toggle__indicator) })] }));
    return label ? (_jsx(Label, { placement: "right", required: required, text: label, description: description, className: "gap-2", ...(labelProps ?? {}), children: formField })) : (formField);
});
//# sourceMappingURL=toggle.js.map