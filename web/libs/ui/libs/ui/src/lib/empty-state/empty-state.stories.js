import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { EmptyState } from "./empty-state";
import { Button } from "../button/button";
import { IconUpload, IconSearch, IconInbox, IconLsLabeling, IconLsReview, IconCheck, IconCloudProviderS3, IconCloudProviderGCS, IconCloudProviderAzure, IconCloudProviderRedis, IconExternal, IconRelationLink, } from "@humansignal/icons";
import { Typography } from "../typography/typography";
import { Tooltip } from "../Tooltip/Tooltip";
const meta = {
    component: EmptyState,
    title: "UI/Empty State",
    parameters: {
        docs: {
            description: {
                component: "A reusable empty state component for displaying various empty states throughout the application with support for different sizes and customizable content.",
            },
        },
    },
    argTypes: {
        size: {
            control: "select",
            options: ["large", "medium", "small"],
            description: "Size of the empty state",
        },
        variant: {
            control: "select",
            options: ["primary", "neutral", "negative", "positive", "warning", "gradient"],
            description: "Color variant of the empty state",
        },
        icon: {
            control: false,
            description: "Icon element to display",
        },
        title: {
            control: "text",
            description: "Main title text",
        },
        description: {
            control: "text",
            description: "Description text below the title",
        },
        actions: {
            control: false,
            description: "Action buttons or other interactive elements",
        },
        additionalContent: {
            control: false,
            description: "Additional content to display between description and actions",
        },
        footer: {
            control: false,
            description: "Footer content displayed at the bottom",
        },
    },
};
export default meta;
// Basic Stories
export const Default = {
    args: {
        size: "medium",
        variant: "primary",
        icon: _jsx(IconInbox, {}),
        title: "Add your first items",
        description: "Start building your collection by adding new items",
        footer: (_jsx(Typography, { variant: "label", size: "small", className: "text-primary-link", children: _jsxs("a", { href: "/docs/labeling-interface", className: "inline-flex items-center gap-1 hover:underline", children: ["Learn more", _jsx(IconExternal, { width: 16, height: 16 })] }) })),
    },
};
export const WithSingleAction = {
    args: {
        size: "medium",
        variant: "primary",
        icon: _jsx(IconUpload, {}),
        title: "Upload your data",
        description: "Choose a file from your computer to get started",
        actions: (_jsx(Button, { variant: "primary", look: "filled", children: "Upload File" })),
    },
};
export const WithMultipleActions = {
    args: {
        size: "medium",
        variant: "primary",
        icon: _jsx(IconUpload, {}),
        title: "Import data to get started",
        description: "Connect your cloud storage or upload files from your computer",
        actions: (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "primary", look: "filled", className: "flex-1", children: "Connect Cloud Storage" }), _jsx(Button, { variant: "primary", look: "outlined", className: "flex-1", children: "Upload Files" })] })),
    },
};
// Size Comparison Stories
export const SizeComparison = {
    render: () => (_jsxs("div", { className: "space-y-12", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Large Size (Data Manager Style)" }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-96", children: _jsx(EmptyState, { size: "large", variant: "primary", icon: _jsx(IconUpload, {}), title: "Import data to get your project started", description: "Connect your cloud storage or upload files from your computer", actions: _jsxs(_Fragment, { children: [_jsx(Button, { variant: "primary", look: "filled", className: "flex-1", children: "Connect Cloud Storage" }), _jsx(Button, { variant: "primary", look: "outlined", className: "flex-1", children: "Import" })] }) }) })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Medium Size (Home Page Style)" }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-64", children: _jsx(EmptyState, { size: "medium", variant: "primary", icon: _jsx(IconUpload, {}), title: "Create your first project", description: "Import your data and set up the labeling interface to start annotating", actions: _jsx(Button, { variant: "primary", look: "filled", children: "Create Project" }) }) })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Small Size (Sidepanel Style)" }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-48", children: _jsx(EmptyState, { size: "small", variant: "primary", icon: _jsx(IconLsLabeling, {}), title: "Labeled regions will appear here", description: "Start labeling and track your results using this panel", footer: _jsx(Typography, { variant: "label", size: "small", className: "text-primary-link", children: _jsxs("a", { href: "/docs/labeling-interface", className: "inline-flex items-center gap-1 hover:underline", children: ["Learn more", _jsx(IconExternal, { width: 16, height: 16 })] }) }) }) })] })] })),
};
// Color Variant Stories
export const ColorVariants = {
    render: () => (_jsxs("div", { className: "grid grid-cols-3 gap-8", children: [_jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-64", children: _jsx(EmptyState, { size: "medium", variant: "primary", icon: _jsx(IconUpload, {}), title: "Primary Variant", description: "Default blue theme for standard empty states" }) }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-64", children: _jsx(EmptyState, { size: "medium", variant: "neutral", icon: _jsx(IconInbox, {}), title: "Neutral Variant", description: "Gray theme for neutral states" }) }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-64", children: _jsx(EmptyState, { size: "medium", variant: "negative", icon: _jsx(IconSearch, {}), title: "Negative Variant", description: "Red theme for error states and failures" }) }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-64", children: _jsx(EmptyState, { size: "medium", variant: "positive", icon: _jsx(IconCheck, {}), title: "Positive Variant", description: "Green theme for success states" }) }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-64", children: _jsx(EmptyState, { size: "medium", variant: "warning", icon: _jsx(IconSearch, {}), title: "Warning Variant", description: "Orange/Yellow theme for warning states" }) }), _jsx("div", { className: "border border-neutral-border rounded-lg p-4 h-64", children: _jsx(EmptyState, { size: "medium", variant: "gradient", icon: _jsx(IconLsLabeling, {}), title: "Gradient Variant", description: "AI gradient theme with special effects and pulsating animation" }) })] })),
};
// Data Manager Inspired Stories
export const DataManagerImport = {
    args: {
        size: "large",
        variant: "primary",
        icon: _jsx(IconUpload, {}),
        title: "Import data to get your project started",
        description: "Connect your cloud storage or upload files from your computer",
        additionalContent: (_jsxs("div", { className: "flex items-center justify-center gap-base", children: [_jsx(Tooltip, { title: "Amazon S3", children: _jsx("div", { className: "flex items-center justify-center p-2", children: _jsx(IconCloudProviderS3, { width: 32, height: 32, className: "text-neutral-content-subtler" }) }) }), _jsx(Tooltip, { title: "Google Cloud Storage", children: _jsx("div", { className: "flex items-center justify-center p-2", children: _jsx(IconCloudProviderGCS, { width: 32, height: 32, className: "text-neutral-content-subtler" }) }) }), _jsx(Tooltip, { title: "Azure Blob Storage", children: _jsx("div", { className: "flex items-center justify-center p-2", children: _jsx(IconCloudProviderAzure, { width: 32, height: 32, className: "text-neutral-content-subtler" }) }) }), _jsx(Tooltip, { title: "Redis Storage", children: _jsx("div", { className: "flex items-center justify-center p-2", children: _jsx(IconCloudProviderRedis, { width: 32, height: 32, className: "text-neutral-content-subtler" }) }) })] })),
        actions: (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "primary", look: "filled", className: "flex-1", children: "Connect Cloud Storage" }), _jsx(Button, { variant: "primary", look: "outlined", className: "flex-1", children: "Import" })] })),
        footer: (_jsx(Typography, { variant: "label", size: "small", className: "text-primary-link hover:underline", children: _jsxs("a", { href: "/docs/import-data", className: "inline-flex items-center gap-1", children: ["See docs on importing data", _jsx(IconExternal, { width: 20, height: 20 })] }) })),
    },
};
export const AnnotatorLabelingState = {
    args: {
        size: "medium",
        variant: "primary",
        icon: _jsx(IconLsLabeling, {}),
        title: "Start labeling tasks",
        description: "Begin labeling to track your progress here",
        actions: (_jsx(Button, { variant: "primary", look: "filled", children: "Label All Tasks" })),
    },
};
export const ReviewerEmptyState = {
    args: {
        size: "medium",
        variant: "primary",
        icon: _jsx(IconLsReview, {}),
        title: "Begin reviewing tasks",
        description: "Import tasks to this project to start reviewing",
    },
};
export const NoResultsFound = {
    args: {
        size: "medium",
        variant: "warning",
        icon: _jsx(IconSearch, {}),
        title: "Refine your search",
        description: "Adjust or clear your filters to see more results",
        actions: (_jsx(Button, { variant: "primary", look: "outlined", children: "Clear Filters" })),
    },
};
export const AssignedTasksEmpty = {
    args: {
        size: "medium",
        variant: "neutral",
        icon: _jsx(IconInbox, {}),
        title: "Wait for task assignment",
        description: "Check back here when tasks get assigned to you",
    },
};
export const LabelingQueueComplete = {
    args: {
        size: "medium",
        variant: "positive",
        icon: _jsx(IconCheck, {}),
        title: "You're all caught up!",
        description: "All tasks in the queue have been completed",
        actions: (_jsx(Button, { variant: "primary", look: "outlined", children: "Go to Previous Task" })),
    },
};
// Complex Content Example
export const ComplexContent = {
    args: {
        size: "large",
        variant: "primary",
        icon: _jsx(IconUpload, {}),
        title: "Upload your files",
        description: "Choose from multiple upload options and formats to get started",
        additionalContent: (_jsxs("div", { className: "text-center", children: [_jsx(Typography, { variant: "label", size: "small", className: "text-neutral-content-subtler mb-2", children: "Supported formats: CSV, JSON, TSV, TXT" }), _jsxs("div", { className: "flex justify-center items-center gap-2 text-neutral-content-subtler", children: [_jsx("div", { className: "w-2 h-2 bg-positive-icon rounded-full" }), _jsx(Typography, { variant: "label", size: "smallest", children: "Drag and drop enabled" })] })] })),
        actions: (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "primary", look: "filled", className: "flex-1", children: "Browse Files" }), _jsx(Button, { variant: "primary", look: "outlined", className: "flex-1", children: "Connect Storage" }), _jsx(Button, { variant: "neutral", look: "outlined", children: "Import From URL" })] })),
        footer: (_jsxs("div", { className: "text-center space-y-1", children: [_jsx(Typography, { variant: "label", size: "small", className: "text-primary-link", children: _jsx("a", { href: "/docs/import-guide", className: "hover:underline", children: "Need help? View our import guide" }) }), _jsx(Typography, { variant: "label", size: "smallest", className: "text-neutral-content-subtler", children: "Maximum file size: 100MB per file" })] })),
    },
};
// Accessibility Example
export const WithAccessibility = {
    args: {
        size: "medium",
        variant: "primary",
        icon: _jsx(IconInbox, {}),
        title: "Build your collection",
        description: "Start adding items to create your first collection",
        titleId: "accessible-empty-title",
        descriptionId: "accessible-empty-desc",
        "aria-label": "Add items to build your collection",
        "data-testid": "accessible-empty-state",
        actions: (_jsx(Button, { variant: "primary", look: "filled", children: "Add First Item" })),
    },
};
// Relations Panel Example
export const RelationsPanel = {
    args: {
        size: "small",
        variant: "primary",
        icon: _jsx(IconRelationLink, {}),
        title: "Create relations between labels",
        description: "Add relations to establish connections between labeled regions",
        actions: (_jsx(Button, { variant: "primary", look: "outlined", size: "small", children: "Add Relation" })),
    },
};
//# sourceMappingURL=empty-state.stories.js.map