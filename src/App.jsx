import React, { useState } from 'react'
import Navbar from './navbar/Navbar'
import CrudRouter from './routes/CrudRouter'
function App() {
  return (
   <div className='container-auto bg-primary-subtle text-danger-emphasis p-3'>
      <div>
        <Navbar/>
      <CrudRouter/>
      </div>
    </div>
  )
}

export default App