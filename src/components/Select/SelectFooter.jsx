// Displays number of selected items
// Provides Select All / Clear All functionality

export default function SelectFooter({selectedCount, total, toggleAll}) {
    return (
        <div className="flex justify-between items-center px-4 py-2 bg-gray-50 border-t text-sm">

            {/* Selected counter */}
            <span className="text-gray-600">
              {selectedCount} of {total} selected
            </span>

            {/* Toggle all selections */}
            <button
                onClick={toggleAll}
                className="text-blue-600 hover:text-blue-800 font-medium transition">
                {selectedCount === total ? "Clear All" : "Select All"}
            </button>
        </div>
    );
}
