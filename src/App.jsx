import AddTasks from "./components/AddTasks";
import Tasks from "./components/tasks";
import { useState } from "react";
import { v4 } from "uuid";



function App() {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Estudar Programação", description: "Estudar programação para se tornar um desenvolvedor full stack.", isCompleted: false, },
        { id: 2, text: "Aprender React", description: "Aprender React para criar aplicações web modernas.", isCompleted: false, },
        { id: 3, text: "Praticar JavaScript", description: "Praticar JavaScript para melhorar as habilidades de programação.", isCompleted: false, },
        
    ]);

function onTaskkClick(taskId){
  const newTasks =  tasks.map((task) => {
    if(task.id === taskId){
      return {...task, isCompleted: !task.isCompleted}
    }
    return task;
  })
  setTasks(newTasks)

}

function onDeleteTaskClick(taskId){
  const newTasks = tasks.filter((task) => task.id !== taskId);
  setTasks(newTasks);
}

function onAddTaskSubmit(title, description){
  const newTask = {
    id: v4(),
    text: title,
    description: description,
    isCompleted: false,
  }
  setTasks([...tasks, newTask]);
}
   

  return (
    <div className="w-screen h-screen  bg-slate-500 flex justify-center p-24">
       <div className="w-125 space-y-4 ">
         <h1 className="text-slate-100 text-3xl   text-center font-bold">GERENCIADOR DE TAREFAS</h1>
        
        <AddTasks onAddTaskSubmit={onAddTaskSubmit}/>

        <Tasks tasks={tasks} onTaskClick={onTaskkClick} 
function onDeleteTaskClick={onDeleteTaskClick}
        />

        </div>        
 
    </div>
     );
}
export default App;
