import { useState } from "react";


function AddTasks( {onAddTaskSubmit} ) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    console.log(title, description);

    return (
        <div className="space-y-4 p-6 bg-slate-300 rounded-md shadow flex flex-col">
            <input type="text" 
            placeholder="Digite o Titulo da tarefa 1:20 " 
            className="bg-slate-200 text-slate-800
             placeholder:text-slate-500 border p-2 rounded-md 
              border-slate-400 focus:outline-slate-400 focus:ring-2
               focus:ring-slate-400"
               value={title}
               onChange={(e) => setTitle(e.target.value)}
            ></input>
            <input type="text" placeholder="Digite a descrição da tarefa" 
            className="bg-slate-200 text-slate-800
             placeholder:text-slate-500 border p-2 rounded-md 
              border-slate-400 focus:outline-slate-400 focus:ring-2
               focus:ring-slate-400     " 
               value={description} 
               onChange={(e) => setDescription(e.target.value)}
               ></input>
            <button 
            onClick={()=> {
                if(!title.trim()  || !description.trim()){
                    return alert("Preencha o titulo e a descrição da Tarefa.")
                }
                onAddTaskSubmit(title, description); 
                setTitle(""); 
                setDescription("");
            }} 
            className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium" 
                
            >Adicionar</button>
        </div>
    )

    
}

export default AddTasks;