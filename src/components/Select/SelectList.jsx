// Renders grouped options
// Flattens grouped data into renderable structure

import { useRef } from "react"
import { useVirtualizer } from "@tanstack/react-virtual"
import SelectOption from "./SelectOption.jsx"

export default function SelectList({ grouped, selected, toggleAll, maxHeight = 300 }) {

    // Reference to scroll container
    const parentRef = useRef(null)

    const flatList = Object.entries(grouped).flatMap(([group, items]) => [
        { type: "group", label: group },
        ...items
    ])

    // Virtualizer configuration
    const rowVirtualizer = useVirtualizer({
        count: flatList.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 40
    })

    return (
        <div ref={parentRef} className="overflow-auto" style={{ maxHeight }}>
            <div style={{ height: `${rowVirtualizer.getTotalSize()}px`, position: "relative" }}>
                {rowVirtualizer.getVirtualItems().map(virtualRow => {
                    const item = flatList[virtualRow.index]

                    return (
                        <div
                            key={virtualRow.index}
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: `${virtualRow.size}px`,
                                transform: `translateY(${virtualRow.start}px)`
                            }}>

                            {/* Render group header or option */}
                            {"type" in item ? (
                                <div className="px-4 py-1 text-xs font-semibold text-gray-500 bg-gray-100 sticky top-0">
                                    {item.label}
                                </div>
                            ) : (
                                <SelectOption option={item} />
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}


