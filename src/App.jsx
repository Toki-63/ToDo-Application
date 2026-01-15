import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { getDatabase, push, ref, set, onValue, remove, update } from "firebase/database";


function App() {


  const notify = () => {
    task == "" ?
      toast.error('Enter your task', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      }) :
      toast.success('You task has been successfully added', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
  }

  const notifyDelete = () => {
    toast.success('Your task has been successfully deleted', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
  }

  const notifyUpdate = () => {
    toast.success('Your task has been successfully updated', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
  }




  const [task, setTask] = useState("")
  const [todos, setTodos] = useState([])
  const [edit, setEdit] = useState(true)
  const [editTask, setEditTask] = useState("")
  const [id, setId] = useState(1)



  const handleChange = (e) => {
    setTask(e.target.value)
  }

  const handleEditChange = (e) => {
    setEditTask(e.target.value)
  }

  const handleClick = (e) => {
    e.preventDefault()
    if (task == "") {
      notify()
    } else {
      const db = getDatabase();
      const newRef = push(ref(db, "todos/"));
      set(newRef, {
        ToDoTask: task,
        completed: false
      }).then(() => {
        notify()
        setTask("")
      })
    }
  }


  useEffect(() => {
    const db = getDatabase();
    const TodoRef = ref(db, "todos/");
    onValue(TodoRef, (snapshot) => {
      const Arr = [];
      snapshot.forEach((item) => {
        Arr.push({value:item.val(), id: item.key})
      })
      setTodos(Arr)
    });

  },[])

  const handleDelete = (id) => {
    const db = getDatabase();
    const TodoRef = ref(db, "todos/" + id);
    remove(TodoRef).then(() => {
      notifyDelete()
    })
  }

  const handleEdit = (value, id) => {
    setEdit(!edit)
    setEditTask(value)
    setId(id)
  }
  

  const handleUpdate = (e) => {
    e.preventDefault()
    const db = getDatabase();
    const TodoRef = ref(db, "todos/" + id);
    update(TodoRef, 
      {ToDoTask: editTask}
    ).then(() => {
      notifyUpdate()
      setEdit(!edit)
      setEditTask("")
    })
  }

  const toggleComplete = (id) => {
    const db = getDatabase();
    const TodoRef = ref(db, "todos/" + id);
    onValue(TodoRef, (snapshot) => {
      const current = snapshot.val();
      if (current) {
        update(TodoRef, { completed: !current.completed });
      }
    }, { onlyOnce: true });
  }


  return (
    <>
      <div className='text-center bg-cyan-800 text-amber-300 text-5xl py-8'>
        <h1>ToDo Application</h1>
      </div>

      <form className="max-w-sm mx-auto mt-20 bg-cyan-800 p-10 rounded-2xl">
        <div className="mb-5">
          <label htmlFor="text" className="block mb-2.5 text-xl font-medium text-heading text-amber-300 text-center ">List Your Task</label>
         {
          edit?
          <input value={task} type="text" id="text" className="bg-neutral-secondary-medium border border-white text-white text-sm rounded-base block w-full px-3 py-2.5 shadow-xs placeholder:text-amber-200 " placeholder="Add your task" onChange={handleChange} />
          :
          <input value={editTask} type="text" id="text" className="bg-neutral-secondary-medium border border-white text-white text-sm rounded-base block w-full px-3 py-2.5 shadow-xs placeholder:text-amber-200 " placeholder="Update your task" onChange={handleEditChange} />

         }
        </div>


        {
          edit?
          <button type="submit" className="text-cyan-800 bg-amber-300 rounded-2xl mx-auto box-border border border-white hover:bg-brand-strong focus:ring-3 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-10 py-2.5 focus:outline-none block" onClick={handleClick}>Submit</button>

          :
          <button type="submit" className="text-white bg-green-500 rounded-2xl mx-auto box-border border border-amber-300 hover:bg-brand-strong   shadow-xs font-medium leading-5 rounded-base text-sm px-10 py-2.5 focus:outline-none block" onClick={handleUpdate}>Update</button>

        }





        <ul className="w-full text-m font-medium text-heading bg-white border border-amber-300 rounded-base mt-10 text-cyan-800 rounded-2xl">
          {
            todos.map((item) => {
              return (
                

                <li key={item.id} className="w-full px-4 py-2 border-b border-amber-300 rounded-2xl flex justify-between items-center">
                  {item.value.ToDoTask}
                  <div className='flex gap-2'>


                  <button onClick={(e)=>{
                    e.preventDefault()
                    handleEdit(item.value.ToDoTask, item.id)
                  }} type='submit' className='px-2 py-1 bg-green-500 rounded-lg text-white text-sm'>Edit</button>


                  <button onClick={()=>handleDelete(item.id)} type='submit' className='px-2 py-1 bg-red-500 rounded-lg text-white text-sm'>Delete</button>


                  </div>
                </li>

               

              )
            })
          }
        </ul>



      </form>





      <ToastContainer />




    </>
  )
}

export default App


