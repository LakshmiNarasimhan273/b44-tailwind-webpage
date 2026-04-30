import React from 'react'

const Navbar = ({ name }) => {
  return (
    <nav className='flex justify-between items-center bg-blue-800 text-white px-10 py-5 shadow-lg'>
      <h1 className='text-2xl font-bold'>{name}</h1>

      <div className='flex gap-8 font-medium'>
        <a href="#about">About</a>  
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar