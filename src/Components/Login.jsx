import React, { useContext, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaGoogle } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import {  signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import auth from '../FireBase/FireBase.init';
import { ProfileData } from '../Context/ProfileContext';




const Login = () => {
  const [show, setShow] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const {saveUserProfile} = useContext(ProfileData)

  const logRef = useRef(null)

  const showPassword = () => {
    setShow(!show)
  }

  const LoginForm = (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    

    signInWithEmailAndPassword(auth, email, password)
      .then(res => {
        const User = res.user
        console.log(User);
        
        saveUserProfile({
          name: User.displayName,
          email: User.email,
          photoURL: User.photoURL,
        })
        if(!User.emailVerified){
          alert('please verify your email')
          setSuccess('Logging Successful!')
          setTimeout(() => {
            setSuccess('')
          }, 3000)
        }
      })
      .catch((error) => {
        console.error('error', error);
        setError(error.message)
        setTimeout(() => {
          setError('')
        }, 3000)
      })
      

  }

  const handleResetPassword = (e) => {
    e.preventDefault()
    const email = logRef.current.value
    sendPasswordResetEmail(auth, email)
    .then(()=> {
      setSuccess('check your email and reset your email password!')
    })
    .catch(error => {
      console.error('error', error)
    })
  }

  return (
    <div className='bg-purple-100 flex items-center justify-center h-screen'>

      <form onSubmit={LoginForm} className='bg-purple-900 p-4 text-white w-1/2 mx-auto rounded-lg shadow-lg'>
        <h2 className='text-xl font-bold text-center mb-5'>Login</h2>
        <div className='flex flex-col gap-4'>
          <input ref={logRef} className='w-full py-2 px-4 text-black rounded-md outline-0 bg-white' placeholder='Email' type="email" name="email" id="" />
          <input className='w-full py-2 px-4 text-black rounded-md outline-0 bg-white' placeholder='password' type={show ? 'text' : 'password'} name="password" id="" />
          <div className='flex items-center justify-between'>
            <div className='flex gap-1 items-center'>
              <input onClick={showPassword} type="checkbox" name="" id="show" />
              <label htmlFor="show">Show password</label>
            </div>
            <p><Link onClick={handleResetPassword} className='text-white hover:underline font-semibold duration-300 transition-all'>Forgot Password?</Link></p>
          </div>
          <input type="submit" value='Login' className='w-full py-2 px-4 bg-amber-600 rounded-md text-lg font-bold cursor-pointer' />
        </div>
        <div className='flex items-center justify-center gap-4 w-full my-6'>
          <hr className='w-1/4 border-gray-400' />
          <span>Or</span>
          <hr className='w-1/4 border-gray-400' />
        </div>
        <div className='flex gap-4 items-center justify-center'>
          <p className='flex items-center justify-center'>
            <button className='flex items-center gap-2 border border-gray-300 p-2 rounded-md cursor-pointer hover:bg-black/20 duration-300'>
              <FaGoogle className='text-amber-500' />
              Login with Google
            </button>
          </p>
          <p className='flex items-center justify-center'>
            <button className='flex items-center gap-2 border border-gray-300 p-2 rounded-md cursor-pointer hover:bg-black/20 duration-300'>
              <FaGithub />
              Login with GitHub
            </button>
          </p>
        </div>
        <p className='my-5 text-center'>Don't have an account? Please <Link to={'/signup'} className='text-amber-400 hover:underline duration-300'>SignUp</Link></p>
      </form>
      <div>
        {
          error && <p className='fixed animate-slide-in bottom-4 right-4 bg-red-600 text-white p-2 rounded-lg max-w-xs break-words z-50'>{error}</p>
        }
      </div>
      <div>
        {
          success && <p className='fixed animate-slide-in bottom-4 right-4 bg-purple-600 text-white p-2 rounded-lg max-w-xs break-words z-50'>{success}</p>
        }
      </div>
    </div>
  )
}

export default Login
