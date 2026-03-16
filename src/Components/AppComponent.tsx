import { Route, Routes } from "react-router-dom"
import Login from "./Login"
import Register from "./Register"
import UserManagement from "./UserManagement"


const AppComponent = () => {
  return (
    <div>
         <Routes>
            <Route path="/" element={<Login/>}></Route>
            <Route path="/register" element={<Register/>}></Route>
            <Route path="/user-management" element={<UserManagement/>}></Route>
         </Routes>
    </div>
  )
}

export default AppComponent