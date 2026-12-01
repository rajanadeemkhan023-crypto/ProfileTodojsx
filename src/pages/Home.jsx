// // import { useEffect } from "react"
// // import { useState } from "react";


// // import {db , collection , addDoc , onSnapshot } from "../Config/FirebaseConfig"
// // function home() {

// // const [value , setvalue] = useState("")

// // const addData = async () => {

// //     const docRef = await addDoc(collection(db, "Upskill") ,{
// //         text : value 
// //     });
// //     console.log("Document written with ID:" , docRef.id);
// // }



// // useEffect (() => {
// //     onSnapshot(collection(db, "Upskill") , (snapshot)=> {
// //         snapshot.docs.forEach(element => {
// //             console.log(element.data().text)
// //         })
// //     })
// // })





// // return(

// //     <div>






// {/* //         fetch("https://fakestoreapi.com/products/")
// //             .then((res) => res.json())
// //             .then((data)  =>{ */}
// {/* //  setProduct((data))
// //  console.log(data)
// //             })   
// //     }
// //     return (     
// //       <div>
// // <h1>Home</h1>
// //       {product.map((item) => ( */}
// {/* //         <div key={item.id}>
// //           <h2>{item.title}</h2>
// //           <img */}
// {/* //             src={item.image}
// //             alt={item.title}
// //             width="200"
// //           />
// //           <p>Price: {item.price}</p>
// //           <p>{item.description}</p>
// //         </div> */}
// {/* //       ))} */}
       
// {/*       
// //         </div>
//     // )
// } */}

// <input type="text" onClick={(e) => setvalue(e.target.value) } />

// <button onClick={addData}>Add</button>

// </div>

// )}

// export default home;


// import { useEffect, useState } from "react";

// import {
//   db,
//   collection,

//   onSnapshot,
//   deleteDoc,
//   doc,
  
// } from "../Config/FirebaseConfig";

// function Home() {

//   const [value, setvalue] = useState("");
//   const [todo, settodo] = useState([]);
//   const [editId, seteditId] = useState(null);

//   // Add and Update Function
 


//   // Get Data Function
//   useEffect(() => {

//    onSnapshot(
//       collection(db, "Upskill"),
  
//    )


//   } );


//   // Delete Function
//   const deleteData = async (id) => {

//     try {

//       await deleteDoc(doc(db, "Upskill", id));

//     } catch (error) {
//       console.log(error);
  

//   };


//   // Edit Function
//   const editData = (item) => {

//     setvalue(item.text);
//     seteditId(item.id);

//   };


//   return (

//     <div>

//       <h1>Todo App</h1>

//       <input
//         type="text"
//         placeholder="Enter your task"
//         value={value}
//         onChange={(e) => setvalue(e.target.value)}
//       />

     



//       {todo.map((item) => (

//         <div key={item.id}>

//           <h3>{item.text}</h3>

//           <button onClick={() => deleteData(item.id)}>
//             Delete
//           </button>

//         </div>

//       ))}

//     </div>

//   );

// }
// }

// export default Home;





// import { useEffect, useState } from "react";

// import {
//   db,
//   collection,
//   addDoc,
//   onSnapshot,
//   deleteDoc,
//   doc,
//   writeBatch,
//   getDocs,
//   updateDoc
// } from "../Config/FirebaseConfig";

// function Home() {

//   const [todo, setTodo] = useState([]);
//   const [value, setValue] = useState("");
//   const [editId, setEditId] = useState(null);

//   // Get Todos from Firebase
//   useEffect(() => {

//     const unsubscribe = onSnapshot(
//       collection(db, "upskill"),
//       (snapshot) => {

//         const todoList = snapshot.docs.map((element) => ({
//           id: element.id,
//           ...element.data()
//         }));

//         setTodo(todoList);
//       }
//     );

//     return () => unsubscribe();

//   }, []);


//   // Add Todo
//   const addTodo = async () => {

//     if (!value.trim()) {
//       console.log("Please enter a todo");
//       return;
//     }

//     try {

//       await addDoc(collection(db, "upskill"), {
//         text: value
//       });

//       setValue("");

//       console.log("Todo Added Successfully");

//     } catch (error) {
//       console.log(error);
//     }

//   };


//   // Edit Todo
//   const editTodo = (item) => {

//     setValue(item.text);
//     setEditId(item.id);

//   };


//   // Update Todo
//   const updateTodo = async () => {

//     if (!value.trim()) {
//       console.log("Please enter a todo");
//       return;
//     }

//     try {

//       await updateDoc(doc(db, "upskill", editId), {
//         text: value
//       });

//       setValue("");
//       setEditId(null);

//       console.log("Todo Updated Successfully");

//     } catch (error) {
//       console.log(error);
//     }

//   };


//   // Delete Single Todo
//   const deleteTodo = async (item) => {

//     try {

//       await deleteDoc(doc(db, "upskill", item.id));

//       console.log("Todo Deleted");

//     } catch (error) {
//       console.log(error);
//     }

//   };


//   // Delete All Todos

// const deleteAll = async () => {
//   if (todo.length === 0) {
//     console.log("No Todos Found");
//     return;
//   }

//   try {
//     const querySnapshot = await getDocs(
//       collection(db, "Upskill-db")
//     );

//     const batch = writeBatch(db);

//     querySnapshot.forEach((doc) => {
//       batch.delete(doc.ref);
//     });

//     await batch.commit();

//     console.log("All Todos Deleted Successfully");

//   } catch (error) {
//     console.log(error);
//   }
// };


//   return (


//     <div>

//       <h1>My Todo App</h1>

//       {/* Input */}

//       <input
//         type="text"
//         placeholder="Enter your Todo"
//         value={value}
//         onChange={(e) => setValue(e.target.value)}
//       />


//       {/* Add / Update Button */}

//       {editId === null ? (

//         <button onClick={addTodo}>
//           Add Todo
//         </button>

//       ) : (

//         <button onClick={updateTodo}>
//           Update Todo
//         </button>

//       )}


//       {/* Delete All Button */}

//       <button onClick={deleteAll}>
//         Delete All
//       </button>


//       {/* Todo List */}

//       <ul>

//         {todo.map((item) => (

//           <li key={item.id}>

//             {item.text}

//             <button onClick={() => editTodo(item)}>
//               Edit
//             </button>

//             <button onClick={() => deleteTodo(item)}>
//               Delete
//             </button>

//           </li>

//         ))}

//       </ul>

//     </div>

//   );

// }

// export default Home;







import { useEffect, useState } from "react";
import {
  db,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  getDocs,
  writeBatch,
  updateDoc
} from "../Config/FirebaseConfig";

import "./Home.css";

function Home() {

  const [todo, setTodo] = useState([]);
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  // Get Todos
  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "upskill"),
      (snapshot) => {

        const todoList = snapshot.docs.map((element) => ({
          id: element.id,
          ...element.data()
        }));

        setTodo(todoList);
      },
      (error) => console.log(error)
    );

    return () => unsubscribe();

  }, []);

  // Add Todo
  const addTodo = async () => {

    if (!value.trim()) return;

    try {

      await addDoc(collection(db, "upskill"), {
        text: value.trim(),
        createdAt: new Date()
      });

      setValue("");

    } catch (error) {
      console.log(error);
    }

  };

  // Edit Todo
  const editTodo = (item) => {

    setValue(item.text);
    setEditId(item.id);

  };

  // Update Todo
  const updateTodo = async () => {

    if (!value.trim() || !editId) return;

    try {

      await updateDoc(doc(db, "upskill", editId), {
        text: value.trim()
      });

      setValue("");
      setEditId(null);

    } catch (error) {
      console.log(error);
    }

  };

  // Delete Single Todo
  const deleteTodo = async (item) => {

    try {

      await deleteDoc(doc(db, "upskill", item.id));

    } catch (error) {
      console.log(error);
    }

  };

  // Delete All Todos
  const deleteAll = async () => {

    if (todo.length === 0) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete all todos?"
    );

    if (!confirmDelete) return;

    try {

      const querySnapshot = await getDocs(
        collection(db, "upskill")
      );

      const batch = writeBatch(db);

      querySnapshot.forEach((item) => {
        batch.delete(item.ref);
      });

      await batch.commit();

      setValue("");
      setEditId(null);

    } catch (error) {
      console.log(error);
    }

  };

  return (

    <div className="todo-page">

      <div className="todo-container">

        <div className="todo-header">

          <div className="todo-icon">✓</div>

          <h1>My Todo App</h1>

          <p>Organize your day, one task at a time.</p>

        </div>

        <div className="todo-input-area">

          <input
            type="text"
            placeholder="What do you need to do?"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                editId === null ? addTodo() : updateTodo();
              }
            }}
          />

          {editId === null ? (

            <button className="add-btn" onClick={addTodo}>
              + Add Task
            </button>

          ) : (

            <button className="update-btn" onClick={updateTodo}>
              Update Task
            </button>

          )}

        </div>

        <div className="todo-list-header">

          <h2>My Tasks</h2>

          <span>{todo.length} Tasks</span>

        </div>

        <div className="todo-list">

          {todo.length === 0 ? (

            <div className="empty-state">
              <div>📝</div>
              <h3>No Tasks Yet!</h3>
              <p>Add your first task to get started.</p>
            </div>

          ) : (

            todo.map((item) => (

              <div className="todo-item" key={item.id}>

                <div className="todo-text">
                  <span className="task-dot"></span>
                  <p>{item.text}</p>
                </div>

                <div className="todo-actions">

                  <button
                    className="edit-btn"
                    onClick={() => editTodo(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(item)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

        <div className="todo-footer">

          <p>You have {todo.length} tasks in your list.</p>

          <button
            className="delete-all-btn"
            onClick={deleteAll}
            disabled={todo.length === 0}
          >
            Delete All Tasks
          </button>

        </div>

      </div>

    </div>

  );

}

export default Home;
