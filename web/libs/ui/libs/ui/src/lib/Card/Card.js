import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from "./Card.module.scss";
import { Tooltip } from "@humansignal/ui";
export const Card = ({ header, extra, headerLine, noMargin, children, style }) => {
    const cardClass = [styles.card, noMargin === true ? styles.cardNoMargin : null].filter(Boolean).join(" ");
    const headerClass = [styles.header, headerLine === false ? styles.headerNoUnderline : null].filter(Boolean).join(" ");
    return (_jsxs("div", { className: cardClass, style: style, children: [(header || extra) && (_jsxs("div", { className: headerClass, children: [_jsx(Tooltip, { title: header, children: _jsx("div", { className: "line-clamp-1", children: header }) }), extra && _jsx("div", { className: styles.headerExtra, children: extra })] })), _jsx("div", { className: styles.content, children: children })] }));
};
//# sourceMappingURL=Card.js.map