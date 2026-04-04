import axios from "axios"
import { useEffect, useState } from "react"

const Admin = () => {
  let [data,setData]=useState([])
  useEffect(()=>{
    axios.get("http://localhost:5000/getusers").then((res)=>{
      setData(res.data)
    })

  },[])
  return (
    <div>
      <table border={1}>
        <tr><th>SNO</th> <th>Name</th><th>UID</th><th>Phno</th><th>Gender</th><th>Marks</th></tr>
        {
          data.map((std,ind)=>{
            return(<tr>
              <td>{ind+1}</td>
              <td>{std.name}</td>
              <td>{std._id}</td>
              <td>{std.phno}</td>
              <td>{std.gen}</td>
              <td>{std.marks==undefined?"pending...":std.marks}</td>
              <td><button>UpdateMarks</button></td>
              <td><button>Delete</button></td>
            </tr>)
          })
        }
      </table>
    </div>
  )
}

export default Admin