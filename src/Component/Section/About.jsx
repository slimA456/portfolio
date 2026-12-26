import React from 'react'
import { PageLoad } from '../../Content'
import { motion as Motion } from "framer-motion"

const About = () => {
  return (
    <Motion.div 
    id="about"
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}}
    
    
    className="w-full py-20 px-4">
      <main className="flex items-center justify-center flex-col py-10">
        <Motion.h1
        initial = {{opacity: 0 , y: 50 }}
        whileInView={{opacity:1, y:0}}
    transition={{duration:0.8, delay:0.2 ,ease: "easeOut"}}
    viewport={{once:true}}
        className="font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter text-center mt-12 space-mono-bold-italic">
          About
        </Motion.h1>

        <div className="flex flex-col mt-10 max-w-4xl space-mono-regular ">
          <Motion.p
            initial = {{opacity: 0 , y: 50 }}
        whileInView={{opacity:1, y:0}}
    transition={{duration:0.8,delay:0.4 }}
    viewport={{once:true}}
          
          className="text-base sm:text-lg lg:text-2xl  tracking-tight mt-5">
            I'm Abu Bakarr Samura, a <strong>software developer</strong> with frontend freelance experience (2023–2025) and a growing focus on <strong>Python backend engineering and AI automation</strong>. I build responsive interfaces and connect them to reliable APIs and databases.
          </Motion.p>

          <Motion.p
            initial = {{opacity: 0 , y: 50 }}
        whileInView={{opacity:1, y:0}}
    transition={{duration:0.8,delay:0.6 }}
    viewport={{once:true}}
           className="text-base sm:text-lg lg:text-2xl space-mono-regular tracking-tight mt-10">
            My latest project, SupportAI, demonstrates secure API design, PostgreSQL transactions, human-in-the-loop approval, automated reporting and failure handling. Its documented test results include 181 passing backend tests and 58 passing frontend tests.
          </Motion.p>

          <Motion.p
            initial = {{opacity: 0 , y: 50 }}
        whileInView={{opacity:1, y:0}}
    transition={{duration:0.8,delay:0.8 }}
    viewport={{once:true}}className="text-base sm:text-lg lg:text-2xl space-mono-regular tracking-tight mt-10">
            I am pursuing a Bachelor of Information Technology at Cavendish University, Uganda (2024–2028, expected). I am based in Kampala and available immediately for remote junior backend, full-stack or AI automation roles and freelance projects.
          </Motion.p>
        </div>
      </main>

      {/* Responsive Cards with Ease-In */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 justify-center mt-20 px-4 ">
        {PageLoad.map((item, index) => (
          <Motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}              // start hidden and slightly down
              whileInView={{ opacity: 1, y: 0 }}      
            transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }} 
            viewport={{ once: true, amount: 0.2 }}
            className="p-6 rounded-xl flex flex-col items-center text-xl sm:text-2xl lg:text-3xl font-heading tracking-tight  transform transition duration-300 ease-in-out hover:scale-105"
          >
            <strong>{item.performance}</strong>
            <span className="space-mono-bold-italic font-bold">{item.name}</span>
          </Motion.div>
        ))}
      </div>
    </Motion.div>
  )
}

export default About