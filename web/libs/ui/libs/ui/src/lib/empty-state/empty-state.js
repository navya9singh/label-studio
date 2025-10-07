import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { forwardRef } from "react";
import { cn } from "../../utils/utils";
import { Typography } from "../typography/typography";
import styles from "./empty-state.module.scss";
// Size configuration
const sizes = {
    large: styles["size-large"],
    medium: styles["size-medium"],
    small: styles["size-small"],
};
// Color variant configuration
const variants = {
    primary: styles["variant-primary"],
    neutral: styles["variant-neutral"],
    negative: styles["variant-negative"],
    positive: styles["variant-positive"],
    warning: styles["variant-warning"],
    gradient: styles["variant-gradient"],
};
const iconSizes = {
    large: { width: 40, height: 40 }, // Data Manager size
    medium: { width: 32, height: 32 }, // Home page - icon fits well in w-12 h-12 container
    small: { width: 24, height: 24 }, // Sidepanel size
};
const titleVariants = {
    large: { variant: "headline", size: "medium" }, // Data Manager
    medium: { variant: "headline", size: "small" }, // Home page
    small: { variant: "label", size: "medium" }, // Sidepanel uses body-medium with font-medium
};
const descriptionVariants = {
    large: { variant: "body", size: "medium" }, // Data Manager
    medium: { variant: "body", size: "small" }, // Home page
    small: { variant: "body", size: "small" }, // Sidepanel uses body-small
};
/**
 * Empty State Component
 *
 * A reusable component for displaying empty states throughout the application.
 * Supports different sizes and customizable content including icons, text, actions, and footer.
 *
 * Features:
 * - Three sizes: large, medium, small
 * - Six color variants: primary, neutral, negative, positive, warning, gradient
 * - Flexible content areas for actions and additional elements
 * - Full accessibility support with ARIA attributes
 * - Consistent spacing and typography
 *
 * @example
 * Basic usage:
 * ```tsx
 * <EmptyState
 *   size="large"
 *   variant="primary"
 *   icon={<IconUpload />}
 *   title="Import your data"
 *   description="Choose a dataset from your computer to get started"
 *   actions={
 *     <Button onClick={onImport}>Import Data</Button>
 *   }
 * />
 * ```
 *
 * @example
 * Multiple actions:
 * ```tsx
 * <EmptyState
 *   size="medium"
 *   variant="neutral"
 *   icon={<IconDatabase />}
 *   title="No data available"
 *   description="There are no records to display at this time"
 *   actions={
 *     <div>
 *       <Button onClick={onCreate}>
 *         Create New Project
 *       </Button>
 *       <Button variant="secondary" onClick={onImport}>
 *         Import Project
 *       </Button>
 *     </div>
 *   }
 * />
 * ```
 *
 * @example
 * Warning states:
 * ```tsx
 * <EmptyState
 *   size="small"
 *   variant="warning"
 *   icon={<IconAlert />}
 *   title="File format not supported"
 *   description="Please upload a CSV, JSON, or XML file"
 *   actions={
 *     <Button onClick={onSelectFile}>Choose Different File</Button>
 *   }
 * />
 * ```
 *
 * @example
 * Error states with custom aria-label:
 * ```tsx
 * <EmptyState
 *   size="medium"
 *   variant="negative"
 *   icon={<IconError />}
 *   title="Failed to load data"
 *   description="Unable to connect to the server. Please check your internet connection."
 *   aria-label="Error occurred while loading data"
 *   actions={
 *     <Button onClick={onRetry}>
 *       Try Again
 *     </Button>
 *   }
 * />
 * ```
 *
 * Accessibility Notes:
 * - Component automatically generates unique IDs for title and description elements
 * - Uses aria-labelledby to reference the title element for screen readers
 * - Uses aria-describedby to reference the description element for context
 * - Provide aria-label when you need a different accessible name than the title
 * - Perfect accessibility out of the box - no manual configuration needed
 */
export const EmptyState = forwardRef(({ size = "medium", variant = "primary", icon, title, description, actions, additionalContent, footer, className, "data-testid": testId, "aria-label": ariaLabel, ...rest }, ref) => {
    // Clone the icon and ensure it has the correct size for the size
    const iconSize = iconSizes[size];
    const iconWithSize = React.cloneElement(icon, {
        width: iconSize.width,
        height: iconSize.height,
    });
    // Get typography configuration for the size
    const titleConfig = titleVariants[size];
    const descriptionConfig = descriptionVariants[size];
    // Generate unique IDs for accessibility
    const titleElementId = `empty-state-title-${Math.random().toString(36).slice(2, 11)}`;
    const descriptionElementId = `empty-state-desc-${Math.random().toString(36).slice(2, 11)}`;
    // Calculate action layout
    const actionLayout = actions
        ? (() => {
            // Filter out null/false values to count actual rendered elements
            const flattenedActions = React.Children.toArray(actions).filter(Boolean);
            const isSingleAction = flattenedActions.length === 1;
            return cn("flex gap-base w-full", isSingleAction ? "justify-center" : "", styles[`actions-${size}`]);
        })()
        : "";
    return (_jsxs("div", { ref: ref, className: cn("empty-state", styles.base, sizes[size], variants[variant], className), "data-testid": testId, "aria-label": ariaLabel, "aria-labelledby": !ariaLabel ? titleElementId : undefined, "aria-describedby": descriptionElementId, ...rest, children: [_jsx("div", { className: cn("empty-state__icon", styles.icon, "flex items-center justify-center rounded-full"), children: iconWithSize }), size === "small" ? (_jsxs("div", { className: cn("empty-state__text-wrapper", styles["text-wrapper"]), children: [_jsx(Typography, { ...titleConfig, className: cn("empty-state__title", styles.title, "text-neutral-content"), id: titleElementId, children: title }), _jsx(Typography, { ...descriptionConfig, className: cn("empty-state__description", styles.description, "text-neutral-content-subtler"), id: descriptionElementId, children: description })] })) : (_jsxs(_Fragment, { children: [_jsx(Typography, { ...titleConfig, className: cn("empty-state__title", styles.title), id: titleElementId, children: title }), _jsx(Typography, { ...descriptionConfig, className: cn("empty-state__description", styles.description, "text-neutral-content-subtler"), id: descriptionElementId, children: description })] })), additionalContent && (_jsx("div", { className: cn("empty-state__additional", styles.additional), children: additionalContent })), actions && (_jsx("div", { className: cn("empty-state__actions", styles.actions), children: _jsx("div", { className: actionLayout, children: actions }) })), footer && _jsx("div", { className: cn("empty-state__footer", styles.footer), children: footer })] }));
});
EmptyState.displayName = "EmptyState";
//# sourceMappingURL=empty-state.js.map