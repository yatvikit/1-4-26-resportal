import { useState } from "react"
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Admin from "./Admin"
import Login from "./Login"
import Logout from "./Logout"
import Nav from "./Nav"
import Reg from "./Reg"
import User from "./User"
import Ct from "./Ct"
import Upd from "./Upd"
import './App.css'
const App = () => {
  let [state,setSate]=useState({"name":"","role":"","_id":""})
  let updstate=(obj)=>{
    setSate({...state,...obj})
  }
  let obj={"state":state,"updstate":updstate}
  return (
    <BrowserRouter>
    <Ct.Provider value={obj}>
    <Nav/>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/reg" element={<Reg/>}/>
      <Route path="/user" element={<User/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="/logout" element={<Logout/>}/>
      <Route path="/upd/:id" element={<Upd/>}/>
    </Routes>
    </Ct.Provider>
    </BrowserRouter>
  )
}

export default App