import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav class="navbar navbar-expand-lg bg-body-tertiary border border-secondary rounded-2">
      <div class="container d-flex h4 justify-content-center">
        <Link to="/create" className="nav-link text-center">Create</Link>
      </div>
    </nav>
  )
}

export default Navbar
