import React, { useState } from 'react'
import Loading from '../utills/Loading';

function Login() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        role:"staff"
    });

    const handleGoogleAuth = ()=>{

    }

    const handleChange = (e)=>{
        const {name,value} = e.target;
        setFormData((prev)=>({...prev,[name]:value}))
    }


    const handleSubmit = (e) => {
        e.preventDefault();

        if(!isLogin && formData.password !== formData.consfirmPassword){
            return setError("password do not match");
        }

    }

    return (
        <>
            {loading && (<Loading />)}
            <div className="  relative flex items-center justify-center min-h-screen">
            
                <div className="w-full mx-5 max-w-md bg-[#e6e8ec] p-6 rounded-2xl shadow-lg">
                    <h2 className="text-2xl font-semibold text-black mt-15 mb-4 text-center">
                        {isLogin ? "Login" : "Register"}
                    </h2>

                    {error && (
                        <div className="mb-3 text-red-500 text-sm bg-red-950/40 p-2 rounded">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                         {/* email */}
                        <div>
                            <label className="block text-gray-900 text-sm mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="w-full p-2 rounded-xl  text-black border border-neutral-700  focus:border-black"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="example@gmail.com"
                                required
                            />
                        </div>

                  
                             {/* username */}
                        {
                            !isLogin && (
                                <div>
                                    <label className="block text-gray-900 text-sm mb-1">Username</label>
                                    <input
                                        type="text"
                                        name="username"
                                        className="w-full p-2 rounded-xl  text-black border border-neutral-700  focus:border-black"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            )
                        }

                        {/* Password */}
                        <div>
                            <label className="block text-gray-900 text-sm mb-1">Password</label>
                            <input
                                type="password"
                                name="password"
                                className="w-full p-2 rounded-xl  text-black border border-neutral-700  focus:border-black"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                      
                        {/* Confirm Password (only Register) */}
                        {!isLogin && (
                            <div>
                                <label className="block text-gray-900 text-sm mb-1">
                                    Confirm Password
                                </label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    className="w-full p-2 rounded-xl  text-black border border-neutral-700  focus:border-black"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        )}
                    
                       {/* role */}
                        <div>
                         <label htmlFor="role" className='block text-sm mb-1 text-gray-900'>Select Role: </label>
                         <select 
                         name="role"
                         id="role"
                         value={formData.role}
                         onChange={handleChange}
                           className="block w-full rounded-xl border  border-neutral-700  bg-white px-3 py-2 text-gray-700 focus:border-black  ">
                           <option value="staff" >staff</option>
                           <option value="admin">admin</option>
                        </select>
                      </div>

                        <button
                            type="submit"
                            className="w-full dark:bg-slate-100 bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition"
                        >
                            {isLogin ? "Login" : "Register"}
                        </button>
                    </form>

                    {/* Toggle */}
                    <p className="text-gray-800 text-sm text-center mt-4">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                        <button
                            className="text-blue-600 hover:underline"
                            onClick={() => setIsLogin((prev) => !prev)}
                        >
                            {isLogin ? "Register" : "Login"}
                        </button>
                    </p>
                    <p className="text-gray-900 text-sm text-center mt-4 ">
                        <button
                            className="hover:underline cursor-pointer"
                            onClick={handleGoogleAuth}>
                            Continue with google ?
                        </button>
                    </p>
                </div>
            </div>


        </>
    )
}

export default Login