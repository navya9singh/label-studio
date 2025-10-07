import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from "./spinner.module.scss";
import { cn } from "@humansignal/shad/utils";
export const Spinner = ({ className, style, size = 32, stopped = false }) => {
    const fullClassName = cn(styles.spinner, className);
    const bodyClassName = cn(styles.body, stopped ? styles.stopped : "");
    const sizeWithUnit = typeof size === "number" ? `${size}px` : size;
    return (_jsx("div", { className: fullClassName, style: { ...(style ?? {}), "--spinner-size": sizeWithUnit }, children: _jsxs("div", { className: bodyClassName, children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }) }));
};
//# sourceMappingURL=spinner.js.map