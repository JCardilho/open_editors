import { ChevronsRightIcon } from "lucide-react";

function Tasks(props){
    console.log(props)
    return (
        <div>
            <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
                {props.tasks.map((task) => (
                    <li className="flex gap-2" 
                    key={task.id}>
                        

                    <button className=
                    "bg-slate-400 w-full text-left text-white p-2 rounded-md"
                    >
                        {task.text}
                        </button>  

                    <button>
                        <ChevronsRightIcon className=
                        "bg-slate-400 p-2 h-full rounded-md text-white"
                        ></ChevronsRightIcon>
                        </button>  
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Tasks;