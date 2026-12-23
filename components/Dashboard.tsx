'use client'
import { notes, tasks, user } from "@/data"
import { useState } from "react"

const Dashboard = () => {
    const todayTasks = tasks.filter(el =>
        el.dueDate === new Date().toLocaleDateString('en-CA')
    )
    const [status,setStatus]=useState(tasks)

    const toggleTask=(id:number)=>{
        setStatus(prev=>prev.map(el=>el.id===id?{...el,status:!el.status}:el))
    }
    return (
        <div className="min-h-screen bg-[#f6f7fb] p-8 text-gray-800">
            {
                user.map(el => {
                    return <div key={el.id}>
                        <h1 className="text-4xl font-bold">Good morning, {el.name}</h1>
                    </div>
                })
            }
            <p className="text-xs text-gray-400 mb-8">
                A little progress each day adds up.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h5 className="text-xs text-gray-400">Tasks completed</h5>
                    <h1 className="text-2xl font-semibold text-gray-900 mt-2">
                        {
                            tasks.filter(el => el.status).length
                        }
                    </h1>
                    <p className="text-xs text-gray-400 mt-2">This week</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h5 className="text-xs text-gray-400">In progress</h5>
                    <h1 className="text-2xl font-semibold text-gray-900 mt-2">
                        {
                            tasks.filter(el => !el.status).length
                        }
                    </h1>
                    <p className="text-xs text-gray-400 mt-2">Keep it going</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h5 className="text-xs text-gray-400">Notes saved</h5>
                    <h2 className="text-2xl font-semibold text-gray-900 mt-2">
                        {
                            notes.length
                        }
                    </h2>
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

                    <table className="w-full border-collapse">
                        <tbody>
                            {
                                todayTasks ? (
                                    status.filter(el => el.dueDate === new Date().toLocaleDateString('en-CA')).map(el => {
                                        return <tr key={el.id} className="flex items-center gap-4 border-b border-gray-100 px-3 py-4 hover:bg-gray-50 transition">
                                            <td><input onChange={()=>toggleTask(el.id)} type="checkbox" checked={el.status} className="h-4 w-4 accent-purple-600 cursor-pointer" /></td>
                                            <td><h1 className={`text-sm font-medium rounded-xl p-1 w-25 text-center ${el.status ? 'text-green-600 bg-green-200' : 'text-orange-500 bg-red-200'}`}>{el.status ? 'Completed' : 'Active'}</h1></td>
                                            <td><h1 className={`text-sm font-medium ${el.status ? 'line-through text-gray-400' : 'text-gray-800'}`}>{el.title}</h1></td>
                                            <td><h1 className="text-xs text-gray-400 ml-auto">{el.dueDate}</h1></td>
                                        </tr>
                                    })
                                ) : (
                                    <h1>0 tasks</h1>
                                )
                            }
                        </tbody>
                    </table>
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
