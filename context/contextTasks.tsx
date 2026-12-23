import { tasks } from "@/data"
import { Children, createContext, useState } from "react"

type TTask={
    id:number
    title:string
    dueDate: string
    priority: string
    status: boolean
}

const TasksContext=createContext(null)

export const TasksProvider=({children}:any)=>{
    const [cTasks,setCTasks]=useState(tasks)
}
const ContextTasks = () => {

  return (
    <div>
        
    </div>
  )
}

export default ContextTasks