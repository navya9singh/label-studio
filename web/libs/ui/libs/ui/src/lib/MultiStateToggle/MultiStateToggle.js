import { jsx as _jsx } from "react/jsx-runtime";
import { clsx } from "clsx";
import styles from "./MultiStateToggle.module.scss";
import { useMemo } from "react";
export const MultiStateToggle = ({ options = [], selectedOption, onChange }) => {
    const selectedIndex = useMemo(() => {
        return options.findIndex((option) => option.value === selectedOption);
    }, [options, selectedOption]);
    return (_jsx("div", { className: clsx(styles.multiStateToggle), children: options?.map((option, index) => (_jsx("button", { className: clsx(styles.multiStateToggle__option, {
                [styles.multiStateToggle__option_selected]: selectedIndex === index,
            }), onClick: () => onChange?.(option.value), type: "button", children: option?.label ?? option.value }, option.value))) }));
};
export default MultiStateToggle;
//# sourceMappingURL=MultiStateToggle.js.map