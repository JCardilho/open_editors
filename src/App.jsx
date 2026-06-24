import AddTasks from "./components/AddTasks";
import Tasks from "./components/tasks";
import { useState } from "react";



function App() {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Estudar Programação", description: "Estudar programação para se tornar um desenvolvedor full stack.", isCompleted: false, },
        { id: 2, text: "Aprender React", description: "Aprender React para criar aplicações web modernas.", isCompleted: false, },
        { id: 3, text: "Praticar JavaScript", description: "Praticar JavaScript para melhorar as habilidades de programação.", isCompleted: false, },
        
    ]);
   

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-24">
       <div className="w-125">
         <h1 className="text-slate-100 text-3xl text-center font-bold">GERENCIADOR DE TAREFAS</h1>
        
        <AddTasks/>

        <Tasks tasks={tasks}/>

        </div>        
 
    </div>
     );
}
export default App;
