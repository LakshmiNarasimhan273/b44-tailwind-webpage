import React from 'react'

const Hero = ({name, role}) => {
  return (
    <header className='h-[80vh] flex flex-col justify-center items-center bg-slate-100'>
      <h2 className='text-6xl font-extrabold mb-4'>Hi, i'm {name}</h2>
      <p className='text-xl bg-blue-800 text-white font-semibold px-6 py-1 rounded-full'>{role}</p>
      <button className='mt-8 bg-blue-200 text-blue-800 font-bold px-4 py-2 rounded-lg'>Download Resume</button>
    </header>
  )
}

export default Hero