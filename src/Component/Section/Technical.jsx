import React from 'react'
import { FaReact } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiPython, SiFastapi, SiPostgresql, SiPytest } from "react-icons/si";
import { SiTypescript } from "react-icons/si";
import { motion as Motion } from "framer-motion"


const Technical = () => {
  return (
    
       <Motion.section 
               id="services"
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full py-20 mt-8'>
        <div className='max-w-6xl mx-auto px-4'>
          <Motion.h1
        initial = {{opacity: 0 , y: 50 }}
        whileInView={{opacity:1, y:0}}
    transition={{duration:0.8,delay:0.2 ,ease: "easeOut"}}
    viewport={{once:true}} className='text-3xl font-bold text-center space-mono-bold-italic'>Technical Skills</Motion.h1>
          <Motion.p
                      initial = {{opacity: 0 , y: 50 }}
                  whileInView={{opacity:1, y:0}}
              transition={{duration:0.8, delay:0.4 }}
              viewport={{once:true}}
                    className='mt-2 text-center space-mono-bold-italic'>Backend engineering, AI automation and frontend development</Motion.p>
          <Motion.h2
          initial = {{opacity: 0 , y: 50 }}
        whileInView={{opacity:1, y:0}}
    transition={{duration:0.8,delay:0.2 ,ease: "easeOut"}}
    viewport={{once:true}}
          className='mt-10 font-bold text-center space-mono-bold-italic'>Core Technologies</Motion.h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6'>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><SiPython size={40} /></strong> 
            <strong className='flex flex-col'>Python
              <span>Backend</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>APIs and automation</p>
              <p className='font-bold mt-2 space-mono-regular'>Error handling & logging</p>
            </div>
           </Motion.div>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><SiFastapi size={40} /></strong> 
            <strong className='flex flex-col'>FastAPI
              <span>Backend</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>REST API development</p>
              <p className='font-bold mt-2 space-mono-regular'>Pydantic & JWT</p>
            </div>
           </Motion.div>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><SiPostgresql size={40} /></strong> 
            <strong className='flex flex-col'>PostgreSQL
              <span>Database</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>SQLAlchemy ORM</p>
              <p className='font-bold mt-2 space-mono-regular'>Transactions & ownership</p>
            </div>
           </Motion.div>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><SiPytest size={40} /></strong> 
            <strong className='flex flex-col'>pytest
              <span>Testing</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>181 backend tests</p>
              <p className='font-bold mt-2 space-mono-regular'>Workflow & security tests</p>
            </div>
           </Motion.div>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><FaReact size={40} /></strong> 
            <strong className='flex flex-col'>React
              <span>Frontend</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>Responsive interfaces</p>
              <p className='font-bold mt-2 space-mono-regular'>API integration</p>
            </div>
           </Motion.div>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><RiNextjsFill size={40} /></strong> 
            <strong className='flex flex-col'>Next.js
              <span>Frontend</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>Web applications</p>
              <p className='font-bold mt-2 space-mono-regular'>Component architecture</p>
            </div>
           </Motion.div>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><SiTypescript size={40} /></strong> 
            <strong className='flex flex-col'>TypeScript
              <span>Frontend</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>Type-safe interfaces</p>
              <p className='font-bold mt-2 space-mono-regular'>API response types</p>
            </div>
           </Motion.div>
            <Motion.div 
               initial = {{opacity: 0, y: 50}}
               whileInView={{opacity:1, y:0}}
               transition={{duration:1,ease: "easeOut"}}
               viewport={{once:true, amount:0.2}} className='w-full flex flex-col border p-6  border-gray-400 rounded-2xl transform transition duration-300 ease-in-out  hover:scale-105
'>
            <div 
            
            className=' flex flex-row items-center gap-4 mb-2
'> <strong className='rounded-xl  w-20 h-20 flex items-center p-5'><RiTailwindCssFill size={40} /></strong> 
            <strong className='flex flex-col'>Tailwind CSS
              <span>Frontend</span>
              </strong></div>

            <div>
              <p className='space-mono-regular'>Responsive layouts</p>
              <p className='font-bold mt-2 space-mono-regular'>Reusable UI components</p>
            </div>
           </Motion.div>
      </div>
      </div>

    </Motion.section>


  )
}

export default Technical