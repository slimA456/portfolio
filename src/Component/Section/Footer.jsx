import React from 'react'
import { connect, QuickLinks } from '../../Content'
import { motion as Motion } from "framer-motion"

const Footer = () => {
  return (
   <div className="flex flex-col md:flex-row border-t justify-center items-center gap-8 md:gap-20 w-full mx-auto mt-10">
  <div className="w-full md:max-w-md flex items-center">

    <Motion.p
                initial = {{opacity: 0 , y: 50 }}
            whileInView={{opacity:1, y:0}}
        transition={{duration:0.8,delay:0.4 }}
        viewport={{once:true}}
               className='text-center space-mono-bold-italic '>Software developer focused on Python backend engineering, AI automation and responsive frontend applications. Available for remote roles and freelance contracts.</Motion.p>
</div>
<Motion.div
 
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}}
    
    >
    <ul className='mt-8 space-mono-bold-italic'>
 {
        QuickLinks.map((item, idx) => {
            // QuickLinks do not have icons; render only the link name
            return (
                <li key={item.id ?? idx} className="mb-2 space-mono-bold-italic"><a href={item.Link}>{item.name}</a></li>
            )
        })
        }



    </ul>
</Motion.div>
<Motion.div
 
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}}
    
    >
   <ul>
 {
        connect.map((item, idx) => {
            const Icon = item.icon;
            return (
                <li key={item.id ?? idx} className="mb-2 flex items-center gap-2 space-mono-bold-italic"> {Icon ? <Icon /> : null}
                    <a href={item.url} target={item.name === "Email" ? undefined : "_blank"} rel="noopener noreferrer">{item.name}</a>
                </li>
            )
        })
    }

    </ul>
</Motion.div>
    </div>
  )
}

export default Footer