import { BrowserRouter as Router,Route,Routes,Navigate } from "react-router-dom"
import Login from "./pages/Auth/Login"
import Signup from "./pages/Auth/Signup"
import Home from "./pages/Main/Home"
import Income from "./pages/Main/Income"
import Expense from "./pages/Main/Expense"
import UserProvider from "./context/userContext"
import { Toaster } from "react-hot-toast"

export default function App() {
  return (
    <UserProvider>
    <>
    
    <Router>
      <Routes>
        <Route path="/" element={<Root />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/signup" element={<Signup />}/>
        <Route path="/dashboard" element={<Home />}/>
        <Route path="/income" element={<Income />}/>
        <Route path="/expense" element={<Expense />}/>
      </Routes>
    </Router>
    </>
    <Toaster
    toastOptions={
      {
        className : "",
        style:{
          fontSize:'13px'
        }
      }
    }
    />
    </UserProvider>
  )
}

const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  return isAuthenticated ? (<Navigate to='/dashboard'/>) : (<Navigate to='/login'/>);
}