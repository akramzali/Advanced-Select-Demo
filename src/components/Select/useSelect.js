// Responsibilities:
// Manages selection state
// Handles search filtering
// Groups filtered results
// Implements select all / clear all logic

import { useMemo, useReducer, useCallback } from "react";

export function useSelect(options, defaultSelected = []) {

    // Reducer handles all state transitions
    const [state, dispatch] = useReducer((state, action) => {
        switch (action.type) {
            case "SET_SELECTED":
                return { ...state, selected: action.payload };
            case "TOGGLE_OPTION":
                const exists = state.selected.find(o => o.id === action.payload.id);
                return {
                    ...state,
                    selected: exists
                        ? state.selected.filter(o => o.id !== action.payload.id)
                        : [...state.selected, action.payload],
                };
            case "SET_QUERY":
                return { ...state, query: action.payload };
            case "CLEAR_SELECTION":
                return { ...state, selected: [] };
            default:
                return state;
        }
    }, { selected: defaultSelected, query: "" });

    // Filter options based on search query
    const filtered = useMemo(
        () => options.filter(o => o.label.toLowerCase().includes(state.query.toLowerCase())),
        [options, state.query]
    );

    // Group filtered results by 'group' field
    const grouped = useMemo(() => {
        const groups = {};
        filtered.forEach(opt => {
            const group = opt.group || "Others";
            if (!groups[group]) groups[group] = [];
            groups[group].push(opt);
        });
        return groups;
    }, [filtered]);

    // Toggle all filtered options
    const toggleAll = useCallback(() => {
        if (state.selected.length === filtered.length) {
            dispatch({ type: "CLEAR_SELECTION" });
        } else {
            dispatch({ type: "SET_SELECTED", payload: filtered });
        }
    }, [state.selected, filtered]);

    return {
        state,
        dispatch,
        filtered,
        grouped,
        toggleAll
    };
}
