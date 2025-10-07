import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { IconSearch } from "@humansignal/icons";
import { cn } from "@humansignal/shad/utils";
function Command({ className, ...props }) {
    return (_jsx(CommandPrimitive, { "data-slot": "command", className: cn("bg-neutral-background border-neutral-border border flex h-full w-full flex-col overflow-hidden rounded-md", className), ...props }));
}
function CommandInput({ className, ...props }) {
    const ref = React.useRef(null);
    return (_jsxs("div", { "data-slot": "command-input-wrapper", className: "flex items-center gap-2 h-8 px-2 m-1 focus-within:border-neutral-border-bold border outline-none border-neutral-border rounded-smaller hover:border-neutral-border-bold shadow-inner box-border", ref: ref, children: [_jsx(IconSearch, { className: "text-neutral-content-subtlest w-6 h-6 flex-none" }), _jsx(CommandPrimitive.Input, { "data-slot": "command-input", className: cn("placeholder:text-neutral-content-subtler flex h-8 w-full rounded-md bg-transparent py-3 outline-hidden disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none border-0", className), ...props })] }));
}
function CommandList({ className, ...props }) {
    return (_jsx(CommandPrimitive.List, { "data-slot": "command-list", className: cn("max-h-[300px] scroll-py-2 overflow-x-hidden overflow-y-auto", className), ...props }));
}
function CommandEmpty({ ...props }) {
    return _jsx(CommandPrimitive.Empty, { "data-slot": "command-empty", className: "py-6 text-center text-sm", ...props });
}
function CommandGroup({ className, ...props }) {
    return _jsx(CommandPrimitive.Group, { "data-slot": "command-group", className: cn(className), ...props });
}
function CommandSeparator({ className, ...props }) {
    return (_jsx(CommandPrimitive.Separator, { "data-slot": "command-separator", className: cn("bg-border -mx-1 h-px", className), ...props }));
}
function CommandItem({ className, ...props }) {
    return _jsx(CommandPrimitive.Item, { "data-slot": "command-item", className: cn(className), ...props });
}
function CommandShortcut({ className, ...props }) {
    return (_jsx("span", { "data-slot": "command-shortcut", className: cn("text-neutral-content-subtle ml-auto text-xs tracking-widest", className), ...props }));
}
export { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator, };
//# sourceMappingURL=command.js.map