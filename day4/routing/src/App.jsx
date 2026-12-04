// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Aboutpage from './pages/Aboutpage'
// import Contactpage from './pages/Contactpage'
// import Coursepage from './pages/Coursepage'
// import Homepage from './pages/Homepage'
// import Loginpage from './pages/Loginpage'
// import NavigationButtons from './components/NavigationButtons'
// import './App.css'

// function App() {
//   return (
//     <BrowserRouter>
//       <NavigationButtons />
//       <Routes>
//         <Route path="/" element={<Homepage />} />
//         <Route path="/about" element={<Aboutpage />} />
//         <Route path="/contact" element={<Contactpage />} />
//         <Route path="/courses" element={<Coursepage />} />
//         <Route path="/login" element={<Loginpage />} />
//         <Route path="/users" element={<Users />} />
//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App
// import Users from './components/Users'
// function App(){
//   return(
//     <div>
//       <Users/>
//     </div>
//   )
// }

// export default App


import StudentCard from './components/StudentCard'
function App(){
  return(
    <div>
      <StudentCard/>
    </div>
  )
}

export default App;