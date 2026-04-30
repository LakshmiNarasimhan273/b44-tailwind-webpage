import React from 'react'

const Projects = ({ datas }) => {
  return (
    <div id='projects' className='py-20 px-10 max-w-5xl mx-auto'>
      <h3 className='text-3xl font-bold mb-10'>My Projects</h3>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {
          datas.map(item => (
            <div className='bg-slate-200 p-6 rounded-xl'>
              <h4 className='text-xl font-bold mb-2'>{item.title}</h4>
              <p className='text-blue-500 font-medium'>{item.tech}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Projects