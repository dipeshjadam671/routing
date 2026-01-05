import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Read() {
  const [users,setUsers] = useState([])
  const navigate = useNavigate()
  useEffect(()=>{
    const savedData = JSON.parse(localStorage.getItem('users')) || []
    setUsers(savedData)
  },[])
 const handleDelete=(id)=>{
    const deleteData = users.filter((user)=>user.id !== id)
    setUsers(deleteData)
    localStorage.setItem('users',JSON.stringify(deleteData))
  }
  const handleUpdate=(id)=>{
    navigate(`/update/${id}`)
  }
  return (
    <div className='d-flex justify-content-center align-items-center text-center mt-2 w-auto'>
      <div className='mw-100'>
      {users.length === 0 ? (
        <p className='h4 text-center'>User List Empty</p>
      ):(
        <div className='table-responsive-sm'>
        <table className='table table-bordered'>
        <thead className='table-dark'>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Education</th>
            <th>gender</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user)=>(
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>{user.email}</td>
              <td>{user.education}</td>
              <td>{user.gender}</td>
              <td>
                <div className='d-flex justify-between gap-1'>
                  <button onClick={()=>handleUpdate(user.id)} className="form-control btn btn-sm btn-primary">Edit</button>
                <button onClick={()=>handleDelete(user.id)} className="form-control btn btn-sm btn-danger">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      )}
      </div>
    </div>
  )
}

export default Read