// * - Connects Headless UI Listbox with useSelect hook
// * - Integrates search, list rendering, and footer actions

import { Fragment } from "react"
import { Listbox, Transition } from "@headlessui/react"
import { useSelect } from "./useSelect";
import SelectSearch from "./SelectSearch.jsx"
import SelectList from "./SelectList.jsx"
import SelectFooter from "./SelectFooter.jsx"

export default function AdvancedSelect({
                                           options,
                                           value = [],
                                           defaultValue = [],
                                           onChange,
                                           multiple = true,
                                           searchable = true,
                                           placeholder = "Select...",
                                           maxHeight = 300,
                                           groupBy
                                       }) {

    // Initialize custom selection logic
    const { state, dispatch, grouped, toggleAll } = useSelect(
        options.map(o => ({ ...o, group: groupBy ? groupBy(o) : o.group })),
        value.length ? value : defaultValue
    )

    return (
        <div className="w-80 relative">
            <Listbox
                value={state.selected}
                onChange={v => {
                    dispatch({ type: "SET_SELECTED", payload: v })
                    onChange && onChange(v)
                }}
                multiple={multiple}
            >
                <div className="relative">
                    <Listbox.Button className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-left flex justify-between items-center shadow-sm hover:border-blue-400 transition">
        <span className="text-sm">
          {state.selected.length === 0
              ? placeholder
              : `${state.selected.length} selected`}
        </span>
                        <span className="text-gray-500 text-xs">▼</span>
                    </Listbox.Button>

                    {/* Dropdown Panel */}
                    <Transition as={Fragment}>
                        <Listbox.Options className="absolute mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">

                            {/* Optional Search Section */}
                            {searchable && (
                                <div className="p-3 border-b bg-gray-50">
                                    <SelectSearch
                                        query={state.query}
                                        setQuery={q =>
                                            dispatch({ type: "SET_QUERY", payload: q })
                                        }
                                    />
                                </div>
                            )}

                            {/* Virtualized List */}
                            <div className="max-h-60 overflow-auto">
                                <SelectList
                                    grouped={grouped}
                                    selected={state.selected}
                                    maxHeight={240}
                                />
                            </div>

                            {/* Footer with Select All / Clear All */}
                            <SelectFooter
                                selectedCount={state.selected.length}
                                total={options.length}
                                toggleAll={toggleAll}
                            />
                        </Listbox.Options>
                    </Transition>
                </div>
            </Listbox>
        </div>
    )
}
