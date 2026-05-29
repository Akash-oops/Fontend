// // import './App.css'
// // // import Name from './Component/Name';
// // // import State from './Component/State'
// // // import Form from './Component/FormHandling'

// // import { useEffect, useState } from 'react'

// // // function App(){
// // //   return(
// // //     <>
// // //     {/* <State></State> */}
// // //     <Form></Form>
// // //   </>
// // //   )
// // // }

// // //fetch()
// // function App(){
// //   const[users, setUsers]=useState<any[]>([])

// //   useEffect(()=>{
// //     fetch("https://jsonplaceholder.typicode.com/users")
// //     .then((response)=>response.json())
// //     .then((data)=>{
// //       setUsers(data);
// //     })
// //     .catch((error)=>{
// //       console.log("Error:", error);
// //     });
// //   }, []);

// //    return (
// //     <>
// //       <h1>User List</h1>

// //       {users.map((user) => (
// //         <div key={user.id}>
// //           <h3>{user.name}</h3>
// //           <p>{user.email}</p>
// //           <hr />
// //         </div>
// //       ))}
// //     </>
// //   )
// // }


// //Axios
// import './App.css'
// import axios from 'axios'
// import { useEffect, useState } from 'react'


// function App() {

//   const [users, setUsers] = useState<any[]>([])

//   useEffect(() => {
//     axios
//     // .get("https://jsonplaceholder.typicode.com/users")
//     .get("http://localhost:8080/api/users/all")
//     .then((response)=>{
//       setUsers(response.data)
//     })
//      .catch((error) => {
//         console.log("Error:", error)
//       })

//   }, [])
//    return (
//     <>
//       <h1>User List</h1>

//       {users.map((user) => (
//         <div key={user.id}>
//           <h3>{user.name}</h3>
//           <p>{user.email}</p>
//           <hr />
//         </div>
//       ))}
//     </>
//   )
// }
    

// export default App


import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [users, setUsers] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // GET ALL USERS
  const getUsers = () => {

    axios
      .get("http://localhost:8080/api/users/all")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // ADD USER
  const addUser = () => {

    const user = {
      name,
      email
    };

    axios
      .post("http://localhost:8080/api/users/add", user)
      .then(() => {

        alert("User Added");

        getUsers();

        setName("");
        setEmail("");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // DELETE USER
  const deleteUser = (id: number) => {

    axios
      .delete(`http://localhost:8080/api/users/delete/${id}`)
      .then(() => {

        alert("User Deleted");

        getUsers();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <h1>CRUD Application</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={addUser}>
        Add User
      </button>

      <hr />

      {users.map((user) => (

        <div key={user.id}>

          <h3>{user.name}</h3>

          <p>{user.email}</p>

          <button onClick={() => deleteUser(user.id)}>
            Delete
          </button>

          <hr />

        </div>
      ))}
    </>
  );
}

export default App;