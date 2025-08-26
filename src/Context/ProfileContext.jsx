import { createUserWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth"
import { createContext, useEffect, useState } from "react"
import auth from "../FireBase/FireBase.init"

export const ProfileData = createContext()


const ProfileContext = ({children}) => {
    const [loading, setLoading] = useState(true)
    const [userProfile, setUserProfile] = useState('')
    const signUp = (email, rePassword) => {
      return createUserWithEmailAndPassword(auth, email, rePassword)
     }

     const saveUserProfile = (profile) =>{
        setUserProfile(profile)
     }
     const logOut = () => {
      return  signOut(auth)
   
     }

     useEffect(()=>{
      onAuthStateChanged(auth, (user) => {
        if(user){
          setUserProfile({
            name: user.displayName,
            email: user.email,
          })

        }else{
          setUserProfile('')
        }
        setLoading(false)
      })
     },[])

    const userInfo = {signUp, saveUserProfile, userProfile, logOut, loading}
  return (
    <ProfileData.Provider value={userInfo}>
      {!loading && children}
    </ProfileData.Provider>
  )
}

export default ProfileContext
