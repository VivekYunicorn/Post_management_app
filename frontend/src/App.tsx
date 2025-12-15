import Login from "./components/Login"
import Signup from "./components/Signup"
import './App.css'
import { Routes,Route, useLocation } from "react-router"
import Dashboard from "./components/Dashboard"
const App = () => {
  const location =  useLocation();

  const showHeader = location.pathname === '/' || location.pathname === '/login';
  return (
    <div className="main">
      {showHeader && <h1>User Authentication System</h1>}
    <Routes>
      <Route path='/' element={<Signup />}/>
      <Route path='/login' element={<Login />}/>
      <Route path='/dashboard' element={<Dashboard />}/>
    </Routes>

  </div>
  )
}

export default App