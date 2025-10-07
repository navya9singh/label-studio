import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import AutoSizer from "react-virtualized-auto-sizer";
import InfiniteLoader from "react-window-infinite-loader";
import { VariableSizeList } from "react-window";
import clsx from "clsx";
export const AutoSizerTable = forwardRef(({ totalCount, loadMore, isItemLoaded, itemData, itemSize, initialScrollOffset, className, children: ItemWrapper, ...rest }, ref) => {
    return (_jsx(AutoSizer, { className: clsx(className), children: ({ width, height }) => (_jsx(InfiniteLoader, { itemCount: totalCount, loadMoreItems: loadMore, isItemLoaded: isItemLoaded, threshold: 5, minimumBatchSize: 30, ref: ref, children: ({ onItemsRendered, ref: infiniteLoaderRef, }) => {
                return (_jsx(VariableSizeList, { ref: infiniteLoaderRef, width: width, height: height, itemCount: totalCount, itemData: itemData, itemSize: itemSize, onItemsRendered: onItemsRendered, initialScrollOffset: initialScrollOffset?.(height) ?? 0, ...rest, children: ItemWrapper }));
            } })) }));
});
AutoSizerTable.displayName = "AutoSizerTable";
export default AutoSizerTable;
//# sourceMappingURL=auto-sizer-table.js.map