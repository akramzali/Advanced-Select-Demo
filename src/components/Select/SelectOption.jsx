// Renders a single selectable option inside Headless UI Listbox.

import { Listbox } from "@headlessui/react"

export default function SelectOption({ option }) {
    return (
        <Listbox.Option
            key={option.id}
            value={option}
            disabled={option.disabled} // Disable interaction if true
            className={({ active }) =>
                `px-4 py-2 cursor-pointer flex items-center gap-2 text-sm transition
                ${active ? "bg-blue-50" : ""} 
                ${option.disabled ? "opacity-50 cursor-not-allowed" : ""}`
            }
        >
            {({ selected }) => (
                <>
                    {/* Checkbox reflects selected state (controlled by Headless UI) */}
                    <input
                        type="checkbox"
                        checked={selected}
                        readOnly
                        className="accent-blue-600"
                    />

                    {/* Option label */}
                    <span>{option.label}</span>
                </>
            )}
        </Listbox.Option>
    )
}

