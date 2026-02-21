import React, { useState } from "react"
import AdvancedSelect from "./components/Select/Select.jsx"

export default function App() {
    const options = [
        { id: "1", label: "React", group: "Frontend" },
        { id: "2", label: "Vue", group: "Frontend" },
        { id: "3", label: "Angular", group: "Frontend" },
        { id: "4", label: "Node.js", group: "Backend" },
        { id: "5", label: "Express", group: "Backend" },
        { id: "6", label: "Tailwind", group: "Design" },
        { id: "7", label: "Figma", group: "Design" }
    ]

    const [selected, setSelected] = useState([])

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-2xl font-bold mb-4">Advanced Select Demo</h1>
            <AdvancedSelect
                options={options}
                value={selected}
                onChange={setSelected}
                multiple
                searchable
                placeholder="Select technologies"
                maxHeight={300}
                groupBy={item => item.group || "Others"}
            />
        </div>
    )
}

