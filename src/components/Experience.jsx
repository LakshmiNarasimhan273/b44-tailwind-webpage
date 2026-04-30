import React from 'react'

const Experience = ({ datas }) => {
  return (
    <div id='experience' className='py-20 px-10 max-w-5xl mx-auto'>
      <h3 className='text-3xl font-bold mb-10'>Experience</h3>

      <div className='flex justify-center gap-10'>
        {
          datas.map(item => (
            <div className='bg-blue-800 px-8 py-2 rounded-lg text-white'>
              <h4 className='text-xl font-semibold'>{item.company}</h4>
              <p className='text-xs font-medium'>{item.role} - {item.year}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Experience