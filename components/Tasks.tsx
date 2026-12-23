'use client'
import { tasks } from "@/data"
import { useState } from "react"

const Tasks = () => {
    const [tasksList,setTasksList]=useState(tasks)

    const deleteTasks=(id:number)=>{
        setTasksList(prev=>prev.filter(el=>el.id!==id))
    }

    const AddTasks=()=>{
        
    }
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
                    <tbody className="bg-white">
                        {
                            tasksList.map(el => {
                                return <tr className="border-b border-gray-100 hover:bg-gray-50 transition" key={el.id}>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{el.title}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{el.dueDate}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-block text-xs font-medium rounded-full text-center px-3 py-1 ${el.priority === 'High' ? 'text-red-600 bg-red-50' :
                                                el.priority === 'Medium' ? 'text-orange-500 bg-orange-50' :
                                                    'text-green-600 bg-green-50'
                                            }`}>{el.priority}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-block text-xs font-medium rounded-full px-3 py-1 ${el.status ? 'text-green-600 bg-green-100' : 'text-orange-500 bg-orange-100'
                                            }`}>{el.status ? 'Completed' : 'Active'}</span>
                                    </td>
                                    <td className="px-3 py-4 whitespace-nowrap">
                                        <button className="text-sm text-gray-500 hover:text-purple-600 mr-3">Edit</button>
                                        <button className="text-sm text-red-500 hover:text-red-700" onClick={()=>deleteTasks(el.id)}>Delete</button>
                                    </td>
                                </tr>
                            })
                        }
                    </tbody>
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
                <hr className="text-blue-500" />

            </div>
        </div>
    )
}

export default Tasks
