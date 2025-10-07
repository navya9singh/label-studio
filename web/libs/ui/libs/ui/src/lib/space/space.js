import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "@humansignal/shad/utils";
import styles from "./space.module.scss";
export const Space = ({ direction = "horizontal", size, className, style, children, spread, stretch, align, }) => {
    const clsToggle = {
        [styles.spread]: spread,
        [styles.stretch]: stretch,
        [styles.sizeSmall]: size === "small",
        [styles.sizeLarge]: size === "large",
    };
    const clsList = [
        direction === "vertical" ? styles.directionVertical : styles.directionHorizontal,
        align === "end" ? styles.alignEnd : styles.alignStart,
    ];
    return (_jsx("div", { className: cn(styles.space, clsToggle, clsList, className), style: style, children: children }));
};
//# sourceMappingURL=space.js.map