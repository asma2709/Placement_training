// import {useEffect, useState} from "react";
// function Users() {
//     const [users, setUsers] = useState([]);
//     useEffect(() => {
//         fetch("https://jsonplaceholder.typicode.com/todos")
//         .then(response=>response.json())
//         .then(data=>setUsers(data))
//         .catch(error=>console.log(error));
//     }, []);
    
//     return(
//         <div>
//             <h1>Users</h1>
//             {
//                 users.slice(0,20).map(todos=>(
//                     <p key={todos.id}>{todos.completed ? "Completed" : "Not-completed` "} {todos.title}</p>
//                 ))
//             }
//         </div>
//     )

// }

// export default Users;


import axios from "axios";
import {useEffect, useState} from "react";
function Users() {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            setUsers(response.data);
        })
        .catch(error => {
            console.log(error);
        });
    }, []);
    
    return(
        <div>
            <h1>Users</h1>
            {
                users.map(user=>(
                    <p key={user.id}>{user.name}</p>
                ))
            }
        </div>
    )

}

export default Users;