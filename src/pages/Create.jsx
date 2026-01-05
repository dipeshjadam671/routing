import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Create() {
    const [form, setForms] = useState({ name: '', email: '', password: '', age: '', education: '', gender: '', terms: false })
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForms({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const previousData = JSON.parse(localStorage.getItem('users')) || []
        const newUsers = { ...form, id: Date.now() }
        const newData = [...previousData, newUsers]
        localStorage.setItem('users', JSON.stringify(newData))
        navigate('/')
    }
    return (
        <div className='d-flex justify-content-center align-items-center mt-2'>
            <div className='bg-success-subtle containter p-3 rounded-2 border border-dark'>
            <form onSubmit={handleSubmit}>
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
                <div>
                    <button type='submit'  className="form-control btn btn-success">Submit</button>
                </div>
            </form>
            </div>
        </div>
    )
}

export default Create