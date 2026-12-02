import React, { useContext, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { shopContext } from '../context/Shopcontext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

    const [currentState, setCurrentState] = useState('Login');
    const {token, setToken, backendUrl} = useContext(shopContext);
    const navigate = useNavigate();

    const name = useRef();
    const password = useRef();
    const email = useRef();

    const onSubmitHandler = async (e)=>{
        e.preventDefault();

        try{
            
            if(currentState === 'Sign Up'){

                const response = await axios.post(backendUrl + '/api/user/register', {
                    name: name.current.value,
                    email: email.current.value,
                    password: password.current.value
                });
                if (response.data.success) {
                    setToken(response.data.token);
                    localStorage.setItem('token', response.data.token);
                }else{
                    toast.error(response.data.message);
                }

            }else{
                const response = await axios.post(backendUrl + '/api/user/login', {
                    email: email.current.value,
                    password: password.current.value
                })
                if(response.data.success){
                    setToken(response.data.token);
                    localStorage.setItem('token', response.data.token);
                }else{
                    toast.error(response.data.message);
                }
            }

        }catch(err){
            console.log(err);
            toast.error(err.response?.data?.message || 'Unable to create account. Please try again.');
        }
    }

    useEffect(()=>{
        if(token){
            navigate('/');
        }
    }, [token, navigate])

    return (
        <form onSubmit={onSubmitHandler} className='flex flex-col item-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
            <div  className='inline-flex items-center gap-2 mb-2 mt-10'>
                <p className='prata-regular text-3xl'>{currentState}</p>
                <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
            </div>
            {currentState === 'Login' ? '' : <input type="text" className='w-full px-3 border border-gray-800 ' placeholder='name' required ref={name} /> }
            <input type="email" className='w-full px-3 border border-gray-800 ' placeholder='email' required ref={email} />
            <input type="password" className='w-full px-3 border border-gray-800 ' placeholder='password' required ref={password}/>

            <div className='w-full flex justify-between text-sm mt-[-8px]'>
                <p className='cursor-pointer'>Forgot your password</p>
                {
                    currentState === 'Login' ? 
                    <p onClick={()=>setCurrentState('sign up')} className='cursor-pointer'>create Account</p> : 
                    <p onClick={()=>setCurrentState('Login')} className='cursor-pointer'>Login Here</p>
                }
            </div>
            <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login' ? 'Sign In': 'Sign Up'}</button>

        </form>
    )
}

export default Login
