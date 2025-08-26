import React, { useContext, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaGoogle } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { ProfileData } from '../Context/ProfileContext';
import { updateProfile } from 'firebase/auth';
import { GoogleAuthProvider, signInWithPopup, GithubAuthProvider, sendEmailVerification  } from "firebase/auth";
import auth from '../FireBase/FireBase.init';
import { Navigate } from 'react-router-dom';


const SignUp = () => {
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const formRef = useRef(null)
  const { signUp, saveUserProfile } = useContext(ProfileData)
  const [check, setCheck] = useState(false)
  const googleProvider = new GoogleAuthProvider();
  const gitProvider = new GithubAuthProvider();

  const showPassword = () => {
    setShow(!show)
  }

  const checkIn = () => {
    setCheck(!check)
  }

  const googleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then(res => {
        const User = res.user
        saveUserProfile({
          name: User.displayName,
          email: User.email,
          photoURL: User.photoURL
        })
        setSuccess(`Welcome ${User.displayName}`)
        setTimeout(() => {
          setSuccess('')
        }, 3000)
      })
      .catch((error)=>{
        setError('Google Sign in Failed, Try again!')
        setTimeout(() => {
          setError('')
        }, 3000)
      })
  }

  const gitSignIn = () => {
    signInWithPopup(auth, gitProvider)
    .then(res=>{
      const User = res.user
      saveUserProfile({
        name: User.displayName,
        email: User.email,
        photoURL: User.photoURL
      })
      setSuccess(`Welcome ${User.displayName}`)
      setTimeout(() => {
        setSuccess('')
      }, 3000)
    })
    .catch((error)=>{
      setError('Git Sign in Failed, Try again!')
      setTimeout(() => {
        setError('')
      }, 3000)
    })
  }

  const formHandle = (e) => {
    e.preventDefault()
    const form = formRef.current
    const name = e.target.name.value
    const email = e.target.email.value
    const password = e.target.password.value
    const rePassword = e.target.rePassword.value

    if (password !== rePassword) {
      alert('password do not match!')
      return
    } else if (password.length < 6 || rePassword.length < 6) {
      setError('password should must be 6 character')
      setTimeout(() => {
        setError('')
      }, 3000)
      return
    }

    if (!check) {
      setError('you must accept the terms and condition')
      setTimeout(() => {
        setError('')
      }, 3000)
      return
    }

    signUp(email, rePassword)
      .then(result => {
        const User = result.user
        updateProfile(User, {
          displayName: name
        })
          .then(() => {
            saveUserProfile({
              name: User.displayName,
              email: User.email,
              photoURL: User.photoURL,
            })
          })
        setSuccess('Registration SuccessFul.....!')
        setTimeout(() => {
          setSuccess('')
        }, 3000)

        sendEmailVerification(User)
        .then(()=>{
          setSuccess('please check your email and verify your account')
          setTimeout(() => {
            setSuccess('')
          }, 3000)
        })
        .catch((error)=> {
          console.error('error', error)
          setError('Failed to send verification email, Try again')
          setTimeout(() => {
            setError('')
          }, 3000)
        })
        
        form.reset()
        setTimeout(()=>{
          navigate('/login')
        },2000)
        setShow(false)
        setCheck(false)
      })
      .catch((error) => {
        setError(error.message)
        setTimeout(() => {
          setError('')
        }, 3000)
      })
  }

  return (
    <div className='bg-purple-100 flex items-center justify-center h-screen overflow-hidden'>

      <form ref={formRef} onSubmit={formHandle} className='bg-purple-900 p-4 text-white w-1/2 mx-auto rounded-lg shadow-lg'>
        <h2 className='text-xl font-bold text-center mb-5'>SignUp</h2>
        <div className='flex flex-col gap-4'>
          <input className='w-full py-2 px-4 text-black rounded-md outline-0 bg-white' placeholder='Write your full name' type="text" name="name" required />

          <input className='w-full py-2 px-4 text-black rounded-md outline-0 bg-white' placeholder='Email' type="email" name="email" required />

          <input className='w-full py-2 px-4 text-black rounded-md outline-0 bg-white' placeholder='password' type={show ? 'text' : 'password'} name="password" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}" title="Must contain at least one number and one uppercase and lowercase letter, and at least 6 or more characters" required />

          <input className='w-full py-2 px-4 text-black rounded-md outline-0 bg-white' placeholder='Confirm password' type={show ? 'text' : 'password'} name="rePassword" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}" title="Must contain at least one number and one uppercase and lowercase letter, and at least 6 or more characters" required />

          <div className='flex items-center justify-between'>
            <div className='flex gap-1 items-center'>
              <input onClick={showPassword} type="checkbox" name="" id="show" />
              <label htmlFor="show">Show password</label>
            </div>
            <p className='text-white hover:underline font-semibold duration-300 transition-all flex gap-2'>
              <input onClick={checkIn} type="checkbox" id='term' />
              <label htmlFor="term">I agree to the <Link to={'/terms'} className='text-amber-500'>Terms & Condition</Link></label>
            </p>
          </div>
          <input type="submit" value='SignUp' className='w-full py-2 px-4 bg-amber-600 rounded-md text-lg font-bold cursor-pointer' />
        </div>
        <div className='flex items-center justify-center gap-4 w-full my-6'>
          <hr className='w-1/4 border-gray-400' />
          <span>Or</span>
          <hr className='w-1/4 border-gray-400' />
        </div>
        <div className='flex gap-4 items-center justify-center'>
          <p onClick={googleSignIn} className='flex items-center justify-center'>
            <button className='flex items-center gap-2 border border-gray-300 p-2 rounded-md cursor-pointer hover:bg-black/20 duration-300'>
              <FaGoogle className='text-amber-500' />
              Login with Google
            </button>
          </p>
          <p onClick={gitSignIn} className='flex items-center justify-center'>
            <button className='flex items-center gap-2 border border-gray-300 p-2 rounded-md cursor-pointer hover:bg-black/20 duration-300'>
              <FaGithub />
              Login with GitHub
            </button>
          </p>
        </div>
        <p className='my-5 text-center'>Already have an account? Please <Link to={'/login'} className='text-amber-400 hover:underline duration-300'>Login</Link></p>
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

export default SignUp
