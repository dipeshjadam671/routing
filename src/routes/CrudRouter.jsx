import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from '../pages/Home'
import Create from '../pages/Create'
import Read from '../pages/Read'
import Update from '../pages/Update'
import Delete from '../pages/Delete'

function CrudRouter() {
  return (
    <div>
      <Routes>
        <Route path='/create' element={<Create/>}/>
        <Route path='/' element={<Read/>}/>
        <Route path='/update/:id' element={<Update/>}/>
        <Route path='/delete' element={<Delete/>}/>
      </Routes>
    </div>
  )
}

export default CrudRouter