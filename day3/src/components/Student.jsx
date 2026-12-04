// function Student(props){
 function Student({name, age, gender}){
    return(
        //hard coded values - it is the way of writing values directly into the code, rather than using variables or dynamic data. In this case, the name and age are hard coded as "John" and "20", respectively.
        // <div>
        //     <h1>Name:John </h1>
        //     <h1>Age: 20</h1>
        // </div>
        //------------------------------------
        //props - it is a way to pass data from a parent component to a child component in React. In this case, the name and age are passed as props from the App component to the Student component.
        // <div>
        //     <h1>Name:{props.name}</h1>
        //     <h1>Age:{props.age}</h1>
        //     <h1>Gender:{props.gender}</h1>
        // </div>
        //------------------------------------
        //destructuring props-it is a way to extract values from objects or arrays and assign them to variables in a more concise manner.
        //in simple words, it allows you to "unpack" values from an object or array and assign them to individual variables with a shorter syntax.
        <div>
            <h1>Name:{name}</h1>
            <h1>Age:{age}</h1>
            <h1>Gender:{gender}</h1>
        </div>

    )
}
export default Student;
