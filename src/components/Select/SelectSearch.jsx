// Provides a debounced search input for filtering select options.

import { useState, useEffect } from "react"

export default function SelectSearch({ query, setQuery }) {
    const [input, setInput] = useState(query)

    // * Updates parent query after 200ms delay.
    // * Cleans up timeout on re-render to avoid memory leaks.
    useEffect(() => {
        const timeout = setTimeout(() => setQuery(input), 200)
        return () => clearTimeout(timeout)
    }, [input])

    return (
        <input
            type="text"
            placeholder="Search..."
            className="w-full border p-2 rounded mb-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={input}
            onChange={e => setInput(e.target.value)}
        />
    )
}


