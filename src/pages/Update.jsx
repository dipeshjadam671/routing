import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Update() {
    const [users,setUsers] = useState([])
    const [form, setForm] = useState({ name: '', email: '', password: '', age: '', education: '', gender: '', terms: false })
    const navigate = useNavigate()
    const {id} = useParams()
    // console.log(id,'iid')
    useEffect(()=>{
        const previousData = JSON.parse(localStorage.getItem('users'))||[]
        setUsers(previousData)
        const prefilledData = previousData.find((user)=>user.id === Number(id))
        if(prefilledData){
            setForm(prefilledData)
        }
    },[])

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    // console.log(users,'users')
    const handleUpdate=(e)=>{
        e.preventDefault()
        const updatedData = users.map((user)=>user.id === Number(id) ? {...user,...form}:user)
        setUsers(updatedData)
        localStorage.setItem('users',JSON.stringify(updatedData))
        setForm({name:'',email:'',age:'',password:'',gender:'',education:'',terms:false})
        navigate('/')
    }
    const handleCancle=()=>{
        navigate('/')
    }
  return (
    <div className='d-flex justify-content-center align-items-center mt-2'>
            <div className='bg-success-subtle containter p-3 rounded-2 border border-dark'>
            <form onSubmit={handleUpdate}>
                <div class="col-auto">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text"
                        value={form.name}
                        name='name'
                        placeholder='Enter Name'
                        onChange={handleChange}
                        className="form-control border border-secondary"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="emai" className="form-label">Email</label>
                    <input type="email"
                        value={form.email}
                        name='email'
                        placeholder='Enter Email'
                        onChange={handleChange}
                        className="form-control border border-secondary"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="age" className="form-label">Age</label>
                    <input type="number"
                        value={form.age}
                        name='age'
                        placeholder='Enter Age'
                        onChange={handleChange}
                        className="form-control border border-secondary"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="education" className="form-label">Education</label>
                    <select name="education"
                        value={form.education}
                        onChange={handleChange}
                         className="form-select border border-secondary"
                         required>
                        <option value="">Education</option>
                        <option value="10th">10th</option>
                        <option value="12th">12th</option>
                        <option value="BTech">BTech</option>
                        <option value="MTech">MTech</option>
                        <option value="BBA">BBA</option>
                        <option value="MBA">MBA</option>
                    </select>
                </div>
                <div classNameName=' d-flex gap-1 justify-content-evenly mt-2 border border-secondary p-2 rounded-2'>
                        <label htmlFor="gender" className="form-check">Gender</label>
                        <input type="radio"
                            name="gender"
                            value='Male'
                            checked={form.gender === 'Male'}
                            onChange={handleChange} 
                            className="form-check-input border border-secondary" id="radioDefault1" 
                            />
                        <label className="form-check-label" for="radioDefault1">Male</label>
                        <input type="radio"
                            name="gender"
                            value='Female'
                            checked={form.gender === 'Female'}
                            onChange={handleChange} 
                            className="form-check-input border border-secondary" id="radioDefault2"
                            />
                        <label className="form-check-label" for="radioDefault2">Female</label>
                        <input type="radio"
                            name="gender"
                            value='Other'
                            checked={form.gender === 'Other'}
                            onChange={handleChange}
                            className="form-check-input border border-secondary" id="radioDefault3"/>
                        <label className="form-check-label" for="radioDefault3">Other</label>
                    </div>
                <div>
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password"
                        value={form.password}
                        name='password'
                        placeholder='Enter Password'
                        onChange={handleChange}
                        className="form-control border border-secondary"
                        required
                    />
                </div>
                <div className="form-check d-flex mt-2 mb-2 gap-2 border border-secondary p-2 rounded-2">
                    <input type="checkbox"
                        value={form.terms}
                        name='terms'
                        onChange={handleChange}
                        required/>
                    <span>I am sure about Terms and Conditions</span>
                </div>
                <div className='d-inline-flex gap-1'>
                     <button type='submit'  className="form-control btn btn-primary">Update</button>
                     <button type='button' onClick={handleCancle}  className="form-control btn btn-light">Cancle</button>
                </div>
            </form>
            </div>
        </div>
  )
}

export default Update