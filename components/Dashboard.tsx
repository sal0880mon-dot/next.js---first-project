
const Dashboard = () => {
    return (
        <div className="min-h-screen bg-[#f6f7fb] p-8 text-gray-800">
            <p className="text-xs text-gray-400 mb-8">
                A little progress each day adds up.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h5 className="text-xs text-gray-400">Tasks completed</h5>
                    <h2 className="text-2xl font-semibold text-gray-900 mt-2">12</h2>
                    <p className="text-xs text-gray-400 mt-2">This week</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h5 className="text-xs text-gray-400">In progress</h5>
                    <h2 className="text-2xl font-semibold text-gray-900 mt-2">4</h2>
                    <p className="text-xs text-gray-400 mt-2">Keep it going</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h5 className="text-xs text-gray-400">Notes saved</h5>
                    <h2 className="text-2xl font-semibold text-gray-900 mt-2">8</h2>
                    <p className="text-xs text-gray-400 mt-2">Your ideas, collected</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <div className="flex justify-between items-center mb-5">
                        <div>
                            <h2 className="text-base font-semibold">Today’s tasks</h2>
                            <p className="text-xs text-gray-400 mt-1">
                                A quick look at what’s on your list.
                            </p>
                        </div>
                        <h5 className="text-xs text-purple-600 cursor-pointer">
                            View all →
                        </h5>
                    </div>

                    <div></div>
                </div>

                <div className="flex flex-col gap-5">
                    <div className="bg-[#eeeaff] rounded-xl p-5">
                        <h4 className="text-[10px] font-medium text-purple-600">
                            WEEKLY GOAL
                        </h4>
                        <h3 className="text-sm font-semibold mt-3">
                            Make time for learning
                        </h3>
                        <p className="text-xs text-gray-500 mt-2">
                            3 of 5 days completed
                        </p>
                        <input
                            type="range"
                            className="w-full mt-5 accent-purple-600 cursor-pointer"
                        />
                        <h6 className="text-right text-xs text-purple-600 mt-1">
                            60%
                        </h6>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-base font-semibold">Recent notes</h3>
                            <h5 className="text-xs text-purple-600 cursor-pointer">
                                All notes →
                            </h5>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium">
                                Ideas for the new project
                            </h4>
                            <p className="text-xs text-gray-400 mt-1">
                                Today · 10:24
                            </p>
                            <hr className="my-4 border-gray-100" />
                            <h4 className="text-sm font-medium">
                                Things to learn this month
                            </h4>
                            <p className="text-xs text-gray-400 mt-1">
                                Yesterday · 18:10
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
