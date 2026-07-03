import { ChevronsRightIcon, TrashIcon } from "lucide-react";

function Tasks({tasks, onTaskClick, onDeleteTaskClick}) {
    
    return (
        <div  >
            <ul className="space-y-4 p-6 bg-slate-300 rounded-md shadow">
                {tasks.map((task) => (
                    <li className="flex gap-2" 
                    key={task.id}>
                        

                    <button  onClick={() => onTaskClick(task.id)}
                    className={`bg-slate-400 w-full text-left text-white p-2 rounded-md ${task.isCompleted && `line-through`}`}
                    >
                        {task.text}
                        
                        </button>  

                    <button>
                        <ChevronsRightIcon className=
                        "bg-slate-400 p-2 w-full h-full rounded-md text-white"
                        ></ChevronsRightIcon>
                        </button> 

                    <button onClick={() => onDeleteTaskClick(task.id)}>
                        <TrashIcon className=
                        "bg-slate-400 p-2 w-full h-full rounded-md text-white"
                        ></TrashIcon>
                        </button>

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Tasks;