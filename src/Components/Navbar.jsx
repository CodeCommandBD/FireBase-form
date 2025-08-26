import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ProfileData } from '../Context/ProfileContext'


const Navbar = () => {
    const { userProfile, logOut } = useContext(ProfileData)

    const handelSignout = () => {
        logOut()
        .then()
        .catch()
    }

    return (
        <div className='bg-purple-600 text-white'>
            <div className='flex items-center justify-between max-w-6xl mx-auto py-5 px-4'>
                <div><h2 className='text-xl font-bold '>FireBase</h2></div>
                <div>
                    <ul className='flex items-center gap-5'>
                        <li><Link to={'/'}>Home</Link></li>
                        <li><Link to={'/product'}>Product</Link></li>
                        <li><Link to={'/contact'}>Contact</Link></li>
                        {
                            userProfile ? <div className='flex gap-2 items-center'>
                                {userProfile.name && <p>{userProfile.name}</p>}
                                {userProfile.photoUrl && <img className='w-8 h-8 rounded-full' src={userProfile.photoUrl}></img>}
                                <li onClick={handelSignout} className='bg-yellow-500 p-2 rounded-md cursor-pointer'>Logout</li>
                            </div> :
                                <>
                                    <li><Link to={'/signup'}>SignUp</Link></li>
                                    <li><Link to={'/login'}>Login</Link></li>
                                </>
                        }

                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Navbar
