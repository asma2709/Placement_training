// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Course from "./components/Course";
// import Footer from "./components/Footer";
// import "./App.css";

// function App() {
//   return (
//     <div className="page-shell">
//       <Navbar />
//       <main>
//         <Hero />
//         <About />
//         <Course />
//       </main>
//       <Footer />
//     </div>
//   );
// }

// export default App;

//--------------------------------------------------------------------
//it is method to assign valur using props and destructuring props in react. it is used to pass data from parent component to child component. it is used to make the code more readable and maintainable.
// import Student from "./components/Student";
// import "./App.css";
// function App() {
//   return (
//     <div>
//       <Student
//         name="John"
//         age="20"
//         gender="Male"
//       />
//       <Student
//        name="kathija"
//         age="21"
//         gender="Female"
//       />
//     </div>
//   );
// }

// export default App;
// //----------------------------------------------------------------------

// import "./App.css";
// import Box from "./components/Box";

// const companies = [
//   {
//     title: "Amazon",
//     description:
//       "Amazon is a global technology company known for online shopping, cloud computing, and digital services.",
//     color: "yellow",
//     buttonText: "Visit Amazon",
//     buttonLink: "https://www.amazon.com",
//   },
//   {
//     title: "Netflix",
//     description:
//       "Netflix is a streaming entertainment company offering films, series, and original productions around the world.",
//     color: "red",
//     buttonText: "Visit Netflix",
//     buttonLink: "https://www.netflix.com",
//   },
//   {
//     title: "Flipkart",
//     description:
//       "Flipkart is an Indian e-commerce company that helps customers shop for products across many categories.",
//     color: "blue",
//     buttonText: "Visit Flipkart",
//     buttonLink: "https://www.flipkart.com",
//   },
// ];

// function App() {
//   return (
//     <main className="companies-page">
//       <header className="companies-heading">
//         <p>Companies to know</p>
//         <h1>Meet the companies shaping how we shop and watch</h1>
//       </header>
//       <section className="company-boxes" aria-label="Featured companies">
//         {companies.map((company) => (
//           <Box key={company.title} {...company} />
//         ))}
//       </section>
//     </main>
//   );
// }

// export default App;

//----------------------------------------------------------------------
//hooks - it is a way to use state and other React features in functional components. it is used to manage state and side effects in functional components. it is used to make the code more readable and maintainable.
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  // function increment() {
  //   setCount(count + 1);
  //   console.log(count+1);
  // }
  // function decrement() {
  //   setCount(count - 1);
  //   console.log(count-1 );
  // }
  // return (
  //   <div>
  //     <h1>Count:{count}</h1>
  //     <button onClick={increment}>Increment</button>
  //     <button onClick={decrement}>Decrement</button>
  //     </div>
  //   )
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export default App;