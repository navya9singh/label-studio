import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Popover } from "./popover";
import { Button } from "@humansignal/ui";
const meta = {
    title: "UI/Popover",
    component: Popover,
    parameters: {
        layout: "centered",
    },
};
export default meta;
export const Default = {
    args: {
        trigger: _jsx(Button, { children: "Click me" }),
        children: _jsx("div", { className: "p-4", children: "Popover content" }),
    },
};
export const WithForm = {
    args: {
        trigger: _jsx(Button, { children: "Open Form" }),
        children: (_jsxs("div", { className: "p-4 w-80", children: [_jsx("h4", { className: "mb-4 font-medium", children: "Settings" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "text-sm font-medium", children: "Name" }), _jsx("input", { type: "text", className: "w-full mt-1 px-3 py-2 border rounded-md", placeholder: "Enter your name" })] }), _jsxs("div", { children: [_jsx("label", { className: "text-sm font-medium", children: "Email" }), _jsx("input", { type: "email", className: "w-full mt-1 px-3 py-2 border rounded-md", placeholder: "Enter your email" })] }), _jsx(Button, { className: "w-full", children: "Save" })] })] })),
    },
};
export const WithList = {
    args: {
        trigger: _jsx(Button, { children: "View Options" }),
        children: (_jsx("div", { className: "p-2 w-48", children: _jsxs("ul", { className: "space-y-1", children: [_jsx("li", { children: _jsx("span", { className: "block w-full px-2 py-1.5 text-left hover:bg-accent rounded-sm cursor-pointer", children: "Option 1" }) }), _jsx("li", { children: _jsx("span", { className: "block w-full px-2 py-1.5 text-left hover:bg-accent rounded-sm cursor-pointer", children: "Option 2" }) }), _jsx("li", { children: _jsx("span", { className: "block w-full px-2 py-1.5 text-left hover:bg-accent rounded-sm cursor-pointer", children: "Option 3" }) })] }) })),
    },
};
export const WithCustomAlignment = {
    args: {
        trigger: _jsx(Button, { children: "Custom Alignment" }),
        align: "start",
        sideOffset: 8,
        children: (_jsx("div", { className: "p-4", children: _jsx("p", { children: "This popover is aligned to the start and has a larger offset." }) })),
    },
};
//# sourceMappingURL=popover.stories.js.map