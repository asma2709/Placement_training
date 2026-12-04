import axios from "axios";
function StudentCard({student}) {

    //CREATE
    function addUser() {
        axios.post("https://jsonplaceholder.typicode.com/users",{
            name: "Asma",
            email: "asma@gmail.com"
        })
        .then(response=>{
            console.log("Added:",response.data);
        })
        .catch(error=>{
            console.log(error);
        });
    }

    //READ
    function getUser(){
        axios.get("https://jsonplaceholder.typicode.com/users/1")
        .then(response=>{
            console.log("User:",response.data);
        })
        .catch(error=>{
            console.log(error);
        });
    }

    //UPDATE
    function updateUser(){
        axios.put("https://jsonplaceholder.typicode.com/users/1",{
            name: "Asma Updated",
            email: "asma.updated@gmail.com"
        })
        .then(response=>{
            console.log("User updated:",response.data);
        })
        .catch(error=>{
            console.log(error);
        });
    }

    //DELETE
    function deleteUser(){
        axios.delete("https://jsonplaceholder.typicode.com/users/1")
        .then(response=>{
            console.log("User deleted:",response.data);
        })
        .catch(error=>{
            console.log(error);
        });
    }

    return (
        <div>
            <h1>Student CRUD Operations</h1>
            <button onClick={addUser}>Add User</button>
            <button onClick={getUser}>Get User</button>
            <button onClick={updateUser}>Update User</button>
            <button onClick={deleteUser}>Delete User</button>
        </div>
    );

}

export default StudentCard;