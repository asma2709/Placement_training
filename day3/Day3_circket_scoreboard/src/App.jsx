// import { useState } from "react";

// function App() {
//   const [sixes, setSixes] = useState(0);
//   const [fours, setFours] = useState(0);
//   const totalScore = sixes * 6 + fours * 4;

//   return (
//     <div>
//       <h1>SCORE BOARD</h1>
//       <div>
//         <h1>SIXES: {sixes}</h1>
//         <button onClick={() => setSixes((value) => value + 1)}>Increment</button>
//         <button onClick={() => setSixes((value) => value-1)}>Decrement</button>
//       </div>
//       <div>
//         <h1>FOURS: {fours}</h1>
//         <button onClick={() => setFours((value) => value + 1)}>Increment</button>
//         <button onClick={() => setFours((value) => value-1)}>Decrement</button>
//       </div>
//       <div>
//         <h1>TOTAL SCORE: {totalScore}</h1>
//         <button onClick={() => {setFours(0); setSixes(0)}}>Reset</button>
//       </div>
//     </div>
//   );
// }

// export default App;

//  return (
//     <div>
//       <h1>Count:{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <button onClick={() => setCount(count - 1)}>Decrement</button>
//     </div>
//   );




//UseEffect has 3types of dependencies
//1. without dependency
//2. Empty dependency
//3. With dependency

//1. Without dependency - it mean that useEffect will be called on every render of the component. It does not depend on any state or props, so it will execute its effect function every time the component re-renders. This can lead to performance issues if the effect is expensive or if it causes additional renders.

import { useEffect } from "react";
function App() {
  useEffect(() => {
    console.log("UseEffect called");
  });
  return(
<div>
  <h1>Hello, World!</h1>
</div>
  )
}
export default App;

//2. with dependency Array - it means that useEffect will be called only when the specified dependencies change. The effect function will run after the initial render and whenever any of the dependencies in the array change. This is useful for optimizing performance and avoiding unnecessary effect executions.
//it will run at initial render
//again it will never render

// import { useEffect } from "react";
// function App() {
//   useEffect(() => {
//     console.log("UseEffect called");
//   },[]);
//   return(
// <div>
//   <h1>Hello, World!</h1>
// </div>
//   )
// }
// export default App;

//3. dependency Array with values- it means that useEffect will be called only once, after the initial render of the component. The effect function will not run on subsequent renders, even if the component's state or props change. This is useful for performing one-time setup or initialization tasks, such as fetching data from an API or setting up event listeners.
// import { useEffect, useState } from "react";
// function App() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     console.log("UseEffect called");
//   },[count]);
//   return(
// <div>
//   <h1>Count:{count}</h1>
//   <button onClick={() => setCount(count + 1)}>Increment</button>
// </div>
//   )
// }
// export default App;


//with dependency arry
// import { useEffect } from "react";
// function App() {
//   useEffect(() => {
//     document.title = "Render App";
//   },[]);
//   return(
// <div>
//   <h1>Hello, World!</h1>
// </div>
//   )
// }
// export default App;