import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, cloneElement, forwardRef, useCallback, useEffect, useMemo, useRef, useState, } from "react";
import { createPortal } from "react-dom";
import { alignElements } from "@humansignal/core/lib/utils/dom";
import { isDefined } from "@humansignal/core/lib/utils/helpers";
import { aroundTransition } from "@humansignal/core/lib/utils/transition";
import { setRef } from "@humansignal/core/lib/utils/unwrapRef";
import styles from "./Tooltip.module.scss";
import clsx from "clsx";
const TooltipInner = forwardRef(({ title, children, alignment, defaultVisible, disabled, style, interactive, theme = "dark", className, }, ref) => {
    const triggerElement = useRef();
    const tooltipElement = useRef();
    const hideTimeoutRef = useRef();
    const [offset, setOffset] = useState({});
    const [visibility, setVisibility] = useState(defaultVisible ? "visible" : null);
    const [injected, setInjected] = useState(false);
    const [align, setAlign] = useState(alignment ?? "top-center");
    const clearHideTimeout = () => {
        if (hideTimeoutRef.current) {
            clearTimeout(hideTimeoutRef.current);
            hideTimeoutRef.current = undefined;
        }
    };
    const calculatePosition = useCallback(() => {
        const parent = triggerElement.current;
        const target = tooltipElement.current;
        if (isDefined(parent) && isDefined(target)) {
            const { left, top, align: resultAlign } = alignElements(parent, target, align, 10);
            setOffset({ left, top });
            setAlign(resultAlign);
        }
    }, [triggerElement.current, tooltipElement.current]);
    const performAnimation = useCallback((visible) => {
        if (tooltipElement.current) {
            aroundTransition(tooltipElement.current, {
                beforeTransition() {
                    setVisibility(visible ? "before-appear" : "before-disappear");
                },
                transition() {
                    if (visible)
                        calculatePosition();
                    setVisibility(visible ? "appear" : "disappear");
                },
                afterTransition() {
                    setVisibility(visible ? "visible" : null);
                    if (visible === false)
                        setInjected(false);
                },
            });
        }
    }, [injected, calculatePosition, tooltipElement]);
    const visibilityClasses = useMemo(() => {
        switch (visibility) {
            case "before-appear":
                return { [styles["before-appear"]]: true };
            case "appear":
                return { [styles.appear]: true, [styles["before-appear"]]: true };
            case "before-disappear":
                return { [styles["before-disappear"]]: true };
            case "disappear":
                return { [styles.disappear]: true, [styles["before-disappear"]]: true };
            case "visible":
                return { [styles.visible]: true };
            default:
                return visibility ? { [styles.visible]: true } : null;
        }
    }, [visibility]);
    const tooltip = useMemo(() => injected ? (_jsx("div", { ref: (el) => setRef(tooltipElement, el), className: clsx(styles.tooltip, visibilityClasses, {
            [styles[`tooltip_align_${align}`]]: true,
            [styles.tooltip_theme_light]: theme === "light",
        }, className), style: {
            ...offset,
            ...style,
            ...(interactive ? { pointerEvents: "auto" } : {}),
        }, onMouseEnter: (_) => {
            if (interactive) {
                clearHideTimeout();
                setVisibility("visible");
                performAnimation(true);
            }
        }, onMouseLeave: (_) => {
            if (interactive) {
                clearHideTimeout();
                hideTimeoutRef.current = setTimeout(() => {
                    performAnimation(false);
                }, 300);
            }
        }, "data-testid": "tooltip", children: _jsx("div", { className: styles.tooltip__body, "data-testid": "tooltip-body", children: title }) })) : null, [injected, offset, title, visibilityClasses, tooltipElement, performAnimation]);
    useEffect(() => {
        if (disabled === true && visibility === "visible")
            performAnimation(false);
    }, [disabled, visibility]);
    const child = Children.only(children);
    const needFallback = !!child.props.disabled;
    const onMouseEnter = (e) => {
        if (disabled === true)
            return;
        setInjected(true);
        child.props.onMouseEnter?.(e);
    };
    const onMouseLeave = (e) => {
        if (disabled === true)
            return;
        if (interactive) {
            clearHideTimeout();
            hideTimeoutRef.current = setTimeout(() => {
                performAnimation(false);
            }, 300);
        }
        else {
            performAnimation(false);
        }
        child.props.onMouseLeave?.(e);
    };
    const clone = cloneElement(child, {
        ...child.props,
        ref(el) {
            setRef(triggerElement, el);
            setRef(ref, el);
        },
        ...(!needFallback ? { onMouseEnter, onMouseLeave } : {}),
    });
    const element = needFallback ? (_jsx("span", { className: styles.wrapper, onMouseEnter: onMouseEnter, onMouseLeave: onMouseLeave, children: clone })) : (clone);
    useEffect(() => {
        if (injected)
            performAnimation(true);
        return () => {
            clearHideTimeout();
        };
    }, [injected, performAnimation]);
    return (_jsxs(_Fragment, { children: [element, createPortal(tooltip, document.body)] }));
});
export const Tooltip = forwardRef((props, ref) => {
    const { children, ...rest } = props;
    const child = Children.only(children);
    if (!props.title)
        return child;
    if (!children || Array.isArray(children)) {
        throw new Error("Tooltip does accept a single child only");
    }
    return _jsx(TooltipInner, { ...rest, children: child, ref: ref });
});
Tooltip.displayName = "Tooltip";
//# sourceMappingURL=Tooltip.js.map