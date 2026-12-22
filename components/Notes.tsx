
const Notes = () => {
  return (
    <div className="min-h-screen bg-[#f7f8fc] p-8">
        <h1 className="text-2xl font-semibold text-gray-900">Notes</h1>
        <p className="mt-1 text-sm text-gray-500">Capture ideas before they disappear.</p>
        <input
          type="search"
          placeholder="Search notes..."
          className="mt-7 w-full max-w-sm rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400"
        />
            <p className="mb-4 mt-5 text-xs text-gray-500">8 notes</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex min-h-[182px] flex-col rounded-xl border border-gray-200 bg-white p-4">
                <h5 className="mb-3 w-fit rounded-full bg-violet-50 px-2 py-1 text-[10px] font-medium text-violet-600">WORK</h5>
                <h4 className="text-sm font-semibold text-gray-900">Project ideas</h4>
                <p className="mt-2 text-xs leading-4 text-gray-500">A few directions for the personal workspace: keep the interface simple, make actions obvious, and focus on daily use.</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                    <p className="text-[10px] text-gray-500">Today · 10:24</p>
                    <p className="cursor-pointer text-xs text-indigo-600 hover:text-indigo-800">Edit</p>
                </div>
            </div>
            <div className="flex min-h-[182px] flex-col rounded-xl border border-gray-200 bg-white p-4">
                <h5 className="mb-3 w-fit rounded-full bg-blue-50 px-2 py-1 text-[10px] font-medium text-blue-600">LEARNING</h5>
                <h4 className="text-sm font-semibold text-gray-900">Things to learn</h4>
                <p className="mt-2 text-xs leading-4 text-gray-500">A few directions for the personal workspace: keep the interface simple, make actions obvious, and focus on daily use.</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                    <p className="text-[10px] text-gray-500">Yesterday · 18:10</p>
                    <p className="cursor-pointer text-xs text-indigo-600 hover:text-indigo-800">Edit</p>
                </div>
            </div>
            <div className="flex min-h-[182px] flex-col rounded-xl border border-gray-200 bg-white p-4">
                <h5 className="mb-3 w-fit rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-600">PERSONAL</h5>
                <h4 className="text-sm font-semibold text-gray-900">Weekly plan</h4>
                <p className="mt-2 text-xs leading-4 text-gray-500">A few directions for the personal workspace: keep the interface simple, make actions obvious, and focus on daily use.</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                    <p className="text-[10px] text-gray-500">Dec 20 · 09:15</p>
                    <p className="cursor-pointer text-xs text-indigo-600 hover:text-indigo-800">Edit</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Notes
