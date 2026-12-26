import React, { useState, useEffect, useCallback } from 'react'
import { GoArrowUpRight } from "react-icons/go";
import { AiOutlineMail } from "react-icons/ai";
import { GrLinkedin } from "react-icons/gr";
import { IoIosLocate } from "react-icons/io";
import { GiClockwork } from "react-icons/gi";
import { motion as Motion } from "framer-motion"
import { TbBrandTelegram } from "react-icons/tb";

const Contact = () => {
  const [formData , setFormData] = useState({
    name:"",
    email:"",
    message:"",
  })

const [errors , setErrors] = useState(
 {
  name:'',
  email:'',
  message:'',
 }
)

const [isSubmitting , setIsSubmitting] = useState(false)
const [serverError, setServerError] = useState('')
const [serverMessage, setServerMessage] = useState('')

// Replace with your Formspree form ID (create a form at https://formspree.io)
const FORMSPREE_URL = 'https://formspree.io/f/mwvpglzv';

const validateField = (e) =>{
  const {name , value} = e.target
  let error = "";

  switch (name){
    case 'name' :
      if (!value.trim()) error = "Name is required"
      else if (value.length < 2) error = " Name must be at least 2 characters"
      else if (value.length > 50) error = " Name must be at most 50 characters"
      break;
      
      case 'email' :
        if (!value.trim()) error = "Email is required"
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = 'Please enter a valid email address';
      }
      break;

      case 'message' :
      if (!value.trim()) error = "Message is required"
      else if (value.length < 10) error = " Message must be at least 10 characters"
      else if (value.length > 2000) error = " message is too long (max 2000)"
      break;
      
  }
  setErrors(prev => ({...prev , [name] : error}))
  return !error;

}

const validateForm = useCallback(() => {
  const newErrors = {}
  let isValid = true;

  if (!formData.name.trim()){
    newErrors.name = "Name is required"
    isValid = false
  }else if (formData.name.length < 2){
    newErrors.name = 'Name must be at least 2 characters'
    isValid = false;
  }

   if (!formData.email.trim()) {
    newErrors.email = 'Email is required';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = 'Please enter a valid email address';
    isValid = false;
  }
  // Validate message
  if (!formData.message.trim()) {
    newErrors.message = 'Message is required';
    isValid = false;
  } else if (formData.message.length < 10) {
    newErrors.message = 'Please provide more details (min 10 characters)';
    isValid = false;
  } else if (formData.message.length > 2000) {
    newErrors.message = 'Message is too long (max 2000 characters)';
    isValid = false;
  }

  setErrors(newErrors);
  return { isValid, newErrors };
}, [formData]);

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
  
  // Clear error when user starts typing
  if (errors[name]) {
    setErrors(prev => ({ ...prev, [name]: '' }));
  }

  // Clear server messages when user modifies the form
  if (serverError) setServerError('');
  if (serverMessage) setServerMessage('');
};

// Validate form inputs with debounce when user types
useEffect(() => {
  const timer = setTimeout(() => {
    if (formData.name || formData.email || formData.message) {
      validateForm();
    }
  }, 500); // Validate 500ms after user stops typing

  return () => clearTimeout(timer);
}, [formData.name, formData.email, formData.message, validateForm]);

const handleSubmit = async (e) => {
  e.preventDefault();
  
  const { isValid, newErrors } = validateForm();
  if (!isValid) {
    // Scroll to first error
    const firstError = Object.keys(newErrors).find(key => newErrors[key]);
    if (firstError) {
      document.querySelector(`[name="${firstError}"]`).focus();
    }
    return;
  }

  setIsSubmitting(true);
  setServerError('');
  setServerMessage('');

  try {
    // Formspree expects form data (FormData) or urlencoded form posts from browsers
    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('email', formData.email);
    payload.append('message', formData.message);

    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: {
        'Accept': 'application/json'
      },
      body: payload,
    });

    if (response.ok) {
      const data = await response.json().catch(() => null);
      console.info('Contact submit success:', { status: response.status, body: data });
      setFormData({ name: '', email: '', message: '' });
      setServerMessage(data?.message || 'Message sent successfully!');
      setServerError('');

      // If Formspree returns a redirect path, follow it after a short delay
      if (data?.next) {
        setTimeout(() => {
          // Use full URL if provided or relative path
          window.location.href = data.next;
        }, 800);
        return;
      }

      // Reset success message after 5 seconds
      setTimeout(() => {
        setServerMessage('');
      }, 5000);
    } else {
      // Try to capture response body for better error messages
      const text = await response.text().catch(() => null);
      let msg;
      try {
        const json = text ? JSON.parse(text) : null;
        msg = json?.error || json?.message || text;
      } catch {
        msg = text || `Submission failed (${response.status})`;
      }
      console.error('Contact submit failed:', { status: response.status, body: msg });
      throw new Error(msg || `Submission failed (${response.status})`);
    }
  } catch (error) {
    console.error('Contact submit error:', error);
    setServerError(error.message || 'Failed to send message. Please try again.');
    setServerMessage('');
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <Motion.div 
    id="contact"
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}}
     className="flex items-center justify-center flex-col w-full py-20 px-4">
  <h1 className="text-xl sm:text-3xl font-bold tracking-wide text-center space-mono-bold-italic">
    Let’s Work Together
  </h1>
  <p className="font-bold  mt-4 text-center max-w-xl space-mono-regular">
    Open to remote junior backend, full-stack and AI automation roles, as well as freelance contracts. Available immediately.
  </p>

   <Motion.div 
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}} className="flex flex-col lg:flex-row gap-5 w-full mt-8 space-mono-regular">
    {/* Left Section */}
     <Motion.div 
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}} className="flex-1">
      <h1 className=" sm:text-2xl text-xl font-bold space-mono-bold-italic">What I'm Looking For</h1>
      <div>
        <p className="mt-4 mb-4 flex items-center gap-2"><GoArrowUpRight/> Remote junior Python / FastAPI backend roles</p>
        <p className="mt-4 mb-4 flex items-center gap-2"><GoArrowUpRight/> Remote freelance and contract opportunities</p>
        <p className="mt-4 mb-4 flex items-center gap-2"><GoArrowUpRight/> Full-stack and AI automation projects</p>
        <p className="mt-4 mb-4 flex items-center gap-2"><GoArrowUpRight/> REST APIs, database integration and workflow automation</p>

        <h1 className="text-xl sm:text-2xl font-bold">Direct Contact</h1>
        <p className="mt-4 mb-4 flex items-center gap-2"><AiOutlineMail/> <a href="mailto:abubakarrsamura105@gmail.com">abubakarrsamura105@gmail.com</a></p>
        <p className="mt-4 mb-4 flex items-center gap-2"><GrLinkedin/> <a href="https://www.linkedin.com/in/abu-samura-386897340/" target="_blank" rel="noopener noreferrer">LinkedIn profile</a></p>
        <p className="mt-4 mb-4 flex items-center gap-2"><IoIosLocate/> Kampala, Uganda</p>
        <p className="mt-4 mb-4 flex items-center gap-2"><GiClockwork/> East Africa Time (UTC+3)</p>
      </div>

       <Motion.div 
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}} className=" p-4 rounded-lg mt-8">
        <h1 className="sm:text-lg lg:xl  space-mono-bold-italic">Current Availability</h1>
        <p className="mt-4 mb-4 text-center space-mono-regular">
          Available immediately for remote work.
        </p>
      </Motion.div>
    </Motion.div>

    {/* Right Section (Form) */}
     <Motion.div 
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}}
     className="my-box rounded-xl flex-1">
      <Motion.form 
    initial = {{opacity: 0, y: 50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1,ease: "easeOut"}}
    viewport={{once:true, amount:0.2}}
       className="flex flex-col w-full p-4 sm:p-6 lg:p-8"
       onSubmit={handleSubmit}
       noValidate>
        {serverMessage && (
         <Motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-green-600 text-sm mt-2"
         >
          {serverMessage}
         </Motion.p>
        )}
        {serverError && (
         <Motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-500 text-sm mt-2"
         >
          {serverError}
         </Motion.p>
        )}
        <span 
        className="font-bold mt-4"
        >Your Name</span>
        <input name="name" type="text" placeholder="John Doe" className="border rounded-xl h-12 px-3 w-full text-sm sm:text-base"
        onChange={handleChange}
        onBlur={validateField}
        value={formData.name} />
        {errors.name && (
         <Motion.p 
          initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-red-500 text-sm mt-1">
          {errors.name}
         </Motion.p>

        
        )}

        <span className="font-bold mt-4">Email Address</span>
        <input name="email" type="email" placeholder="john@example.com" className="border rounded-xl h-12 px-3 w-full text-sm sm:text-base" 
        onChange={handleChange}
        value={formData.email}
        onBlur={validateField}  />
        {errors.email && (
          <Motion.p
          initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-red-500 text-sm mt-1">
          {errors.email}
        </Motion.p>
        )}

        <span className="font-bold mt-4">
          
          Message</span>
        <textarea 
        name='message'
        value={formData.message}
        onBlur={validateField}
        onChange={handleChange}
        className={`border rounded-xl p-3 min-h-24 sm:min-h-28 md:min-h-32 w-full mt-1 text-sm sm:text-base resize-none ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
        ></textarea>

        <p className="font-bold  rounded-xl mt-2 space-mono-regular">
          Please include the role or project scope, tech stack, timeline and compensation.
        </p>
        <Motion.div
       whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        
        className='w-full h-12 bg-(--silver-3) mt-4 rounded-xl'> 
          <button
      type="submit"
      disabled={isSubmitting}
      className="font-bold w-full h-full flex items-center justify-center px-3 py-2 gap-2 sm:gap-4 backdrop-blur disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base whitespace-nowrap"
    >
      <span className="hidden sm:inline">{isSubmitting ? 'Sending...' : 'Submit Form'}</span>
      <span className="sm:hidden">{isSubmitting ? 'Sending' : 'Submit'}</span>
      <TbBrandTelegram size={20} className="shrink-0" />
    </button>
        </Motion.div>
      </Motion.form>
    </Motion.div>
  </Motion.div>
</Motion.div>
  )}

  export default Contact