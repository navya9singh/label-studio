import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Popover as ShadPopover, PopoverTrigger, PopoverContent, PopoverAnchor, } from "../../shad/components/ui/popover";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";
import styles from "./popover.module.scss";
const Popover = ({ trigger, children, align = "start", sideOffset = 4, className, ...props }) => {
    return (_jsxs(ShadPopover, { ...props, children: [_jsx(PopoverTrigger, { "data-slot": "popover-trigger", asChild: true, children: trigger }), _jsx(PopoverContent, { align: align, sideOffset: sideOffset, "data-slot": "popover-content", className: twMerge(clsx("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-99999 origin-(--radix-popover-content-transform-origin) rounded-md outline-hidden min-w-full bg-neutral-background", styles.popover, className)), children: children })] }));
};
export { PopoverTrigger, PopoverContent, PopoverAnchor, Popover };
//# sourceMappingURL=popover.js.map