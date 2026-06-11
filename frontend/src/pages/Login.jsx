import React, {  useContext, useState } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Login = () => {

    const [currState, setCurrState] = useState("Sign up")
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [bio, setBio] = useState("")
    const [isdataSubmitted, setIsDataSubmitted] = useState(false);

    const {login} = useContext(AuthContext);

    const navigate = useNavigate();


    const onsubmitHandler =  (e) => {
        e.preventDefault();

        if (currState === "Sign up" && !isdataSubmitted) {
            setIsDataSubmitted(true)
            return;
        }

        login(currState === "Sign up" ? "signup" : "login", {fullName, email, password, bio})
    }







    return (
        <div className='min-h-screen bg-ceover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
            {/* LEFT */}
            <img src={assets.logo_big} alt="" className='w-[min(350px)]' />
            {/* RIGHT */}

            <form onSubmit={onsubmitHandler}
                className='border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg w-[30%]'>
                <h2 className='font-medium text-2xl flex justify-between items-center'>{currState}
                    {isdataSubmitted &&
                        <img src={assets.arrow_icon} alt="arrow" className='w-5 cursor-pointer' onClick={() => setIsDataSubmitted(false)} />}
                </h2>
                {currState === "Sign up" && !isdataSubmitted && (
                    <input onChange={(e) => setFullName(e.target.value)} value={fullName}
                        type="text" className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='FullName' required />)}


                {!isdataSubmitted && (
                    <>
                        <input onChange={(e) => setEmail(e.target.value)} value={email}
                            type="email" className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='Email ID' required />

                        <input onChange={(e) => setPassword(e.target.value)} value={password}
                            type="password" className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='Password' required />
                    </>)}

                {currState === "Sign up" && isdataSubmitted && (
                    <textarea placeholder='Provide a short bio...' rows={4} onChange={(e) => setBio(e.target.value)} value={bio}
                        className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'>

                    </textarea>
                )}

                <button type='submit'
                    className='py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'

                >
                    {currState === "Sign up" ? "Create Account" : "Login Now"}
                </button>
{/* 
                <div className='flex items-center gap-2 text-sm text-gray-500'>
                    <input type="checkbox" />
                    <p>Agree to the Terms of use & privacy policy</p>
                </div> */}

                <div className='flex flex-col gap-2'>
                    {currState === "Sign up" ? (
                        <p className='text-sm text-gray-600'>Already Have an Account ? <span className='font-medium text-violet-500 cursor-pointer' onClick={() => { setCurrState("Login"); setIsDataSubmitted(false) }}>Login here</span></p>
                    ) : (
                        <p className='text-sm text-gray-600'>Create an Account<span className='font-medium text-violet-500 cursor-pointer' onClick={() => { setCurrState("Sign up") }}>Click here</span></p>
                    )}

                </div>



            </form>


        </div>
    )
}

export default Login