import { useEffect, useState } from "react";
import Search from "./Component/Search";
import axios from "axios";



function App() {

type Todo = {
  task: string,
  _id: string
  done: boolean

}

const[todo, setTode] = useState<Todo[]>([])
const [result, setresult] = useState("")

function handleDelete(id:string){
axios.delete("http://localhost:5000/Delete/"+id)
.then((response) =>{
  location.reload()
})
.catch((error) =>setresult(error.data.error))  
}   


function Handle_edit(id:string){
axios.put("http://localhost:5000/updatenow/"+id)
.then(response => {
  location.reload()
})
.catch(error => setresult(error.data.error))
}


useEffect(()=>{
      axios.get("http://localhost:5000/getData")
      .then(response=>setTode(response.data.getuserData))
      .catch((err)=>console.log(err))
    }, [])

  return (

  
   <div className="container mt-5">
        {result}
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-center mb-4">✅ To-Do List</h3>

          <Search />

          {/* Tasks */}
          {todo.length === 0 ? (
            <h5 className="text-muted text-center">No tasks found</h5>
          ) : (
            <ul className="list-group">
              {todo.map((todos, index) => (
                <li
                  key={index}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  {todos.done? <><span style={{color:"red"}}>{todos.task}</span></>:<><span>{todos.task}</span></>}
                  



                  <div>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>Handle_edit(todos._id)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={()=>handleDelete(todos._id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
    

};

export default App;