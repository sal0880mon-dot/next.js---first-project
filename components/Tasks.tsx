
const Tasks = () => {
  return (
    <div className="min-h-screen bg-[#f7f8fc] p-8">
        <h1 className="text-2xl font-semibold text-gray-900">Tasks</h1>
        <p className="text-sm text-gray-500 mt-1">Plan your work and keep track of progress.</p>

        <div className="flex items-center gap-3 mt-6">
            
        <input
          type="search"
          placeholder="Search tasks..."
          className="w-72 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400"
        />

        <button className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
          All tasks ▾
        </button>

        </div>
        <p className="mt-5 mb-3 text-xs text-gray-500">8 tasks</p>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-left text-sm">
                <thead className="text-xs text-gray-500">
                    <tr className="border-b border-gray-100">
                        <th className="px-4 py-4 font-medium">TASK</th>
                        <th className="px-4 py-4 font-medium">DUE DATE</th>
                        <th className="px-4 py-4 font-medium">PRIORITY</th>
                        <th className="px-4 py-4 font-medium">STATUS</th>
                        <th className="px-4 py-4 font-medium">ACTIONS</th>
                    </tr>
                </thead>
                <tbody></tbody>
                <tfoot>
                    <tr className="border-t border-gray-100 text-xs text-gray-500">
                        <td className="px-4 py-5">Showing 6 of 8 tasks</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td className="px-4 py-5 text-indigo-600">←　1　2　→</td>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div>
  )
}

export default Tasks
