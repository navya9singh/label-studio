import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@humansignal/shad/components/ui/card";
import { cn } from "@humansignal/shad/utils";
export function SimpleCard({ children, title, description, flushContent = false, flushHeader = false, headerClassName, contentClassName, className: cls, ...rest }) {
    const className = cn("bg-transparent", cls);
    const hasHeaderContent = Boolean(title || description);
    const headerClass = cn(flushHeader ? "p-0" : "p-4 pb-2", headerClassName);
    const contentClass = cn(flushContent ? "p-0" : "p-4", { "pt-0": hasHeaderContent && !flushContent }, contentClassName);
    return (_jsxs(Card, { className: className, ...rest, children: [hasHeaderContent && (_jsxs(CardHeader, { className: headerClass, children: [title && _jsx(CardTitle, { className: "flex justify-between font-medium", children: title }), description && _jsx(CardDescription, { children: description })] })), _jsx(CardContent, { className: contentClass, children: children })] }));
}
//# sourceMappingURL=index.js.map