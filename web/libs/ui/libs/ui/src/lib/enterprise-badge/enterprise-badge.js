import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import clsx from "clsx";
import { IconSpark } from "../../assets/icons";
import styles from "./enterprise-badge.module.scss";
export const EnterpriseBadge = ({ className, filled }) => {
    return (_jsx("div", { className: clsx(styles.badge, { [styles.filled]: filled }, className), children: _jsxs("div", { className: clsx(styles.label), children: [_jsx(IconSpark, { className: clsx(styles.icon) }), "Enterprise"] }) }));
};
export default EnterpriseBadge;
//# sourceMappingURL=enterprise-badge.js.map