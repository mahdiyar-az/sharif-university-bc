import logo from '../assets/robot12.png';
import {Link, useNavigate} from "react-router-dom";

import {checkPassword, checkUsername} from "../utils/validation.js";
import {changePasswordIcon} from "../utils/event.js";

import {toast} from "react-toastify";
import {useRef} from "react";
import {toEnglish, trimify} from "../utils/normalizeText.js";
import PasswordInput from "../components/PasswordInput.jsx";
import {buttonLoading} from "../utils/buttonLoading.js";
import {postRequests, set_localStorage, setCookie} from "../components/utility.js";
import {useAuth} from "../components/AuthContext.jsx"; // Tell webpack this JS file uses this image

function Login() {
    const login_ref = useRef(null);
    const navigate = useNavigate();
    const {login} =useAuth()
    const username_ref = useRef(null);
    const password_ref = useRef(null);
    function check_login(){
        const loader = new buttonLoading();
        loader.btn = login_ref.current;
        loader.start();

        username_ref.current.value = toEnglish(trimify(username_ref.current.value))
        password_ref.current.value = toEnglish(trimify(password_ref.current.value))
        if (!username_ref.current.value.length){
            toast.error('نام کاربری را وارد کنید.')
            loader.stop()
        } else if (!password_ref.current.value.length){
            toast.error('رمز عبور را وارد کنید.')
            loader.stop()
        } else {
            let j ={
                "username":username_ref.current.value,
                "password":password_ref.current.value
            }

            postRequests("accounts/api/v1/login/", j, (response) => {
                loader.stop()
                if (response.status_m == 400){
                    toast.error('نام کاربری یا رمز عبور اشتباه وارد شده است.')
                    return ;
                }
                if (response.status_m == 200){
                    toast.success('ورود موفقیت آمیز بود')
                    login()

                    set_localStorage("username",response["username"])
                    set_localStorage("phone_number",response["phone_number"])

                    setCookie("l_token_a",response.tokens.access)
                    setCookie("l_token_r",response.tokens.refresh)

                    navigate("/dashboard", { replace: true });
                    return ;
                }
            });
        }


    }
    return(
        <div>

            <main className="hero-pattern flex-grow flex items-center justify-center py-18 px-4">

                <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center">

                    <div className="md:w-2/2">
                        <div className="bg-gradient-to-br from-[rgba(30,41,59,0.8)] to-[rgba(15,23,42,0.8)] border border-[rgba(79,70,229,0.2)] backdrop-blur-[10px] rounded-2xl shadow-xl p-8 md:p-10 max-w-md mx-auto">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-bold mb-2">ورود به حساب کاربری</h2>
                                <p className="text-slate-400">به دنیای پرامپت‌نویسی خوش آمدید</p>
                            </div>

                            <form>
                                <div className="mb-6">
                                    <label htmlFor="username" className="block text-sm font-medium mb-2">نام کاربری</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                            </svg>
                                        </div>
                                        <input
                                            ref={username_ref}
                                            id="username"
                                            name="username"
                                            type="text"
                                            required
                                            maxLength="15"
                                            onChange={()=>{username_ref.current.value=toEnglish(trimify(username_ref.current.value))}}
                                            className="bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)] w-full py-3 px-4 pr-10 rounded-lg focus:outline-none" placeholder="نام کاربری خود را وارد کنید"/>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <label htmlFor="password" className="block text-sm font-medium">رمز عبور</label>
                                        <Link to='/forget_password' className="text-xs text-indigo-400 hover:text-indigo-300">فراموشی رمز عبور؟</Link>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                            </svg>
                                        </div>
                                        <PasswordInput class_l='z-10 bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)]" w-full py-3 px-4 pr-10 rounded-lg focus:outline-none' ref={password_ref} />


                                    </div>
                                </div>

                                <div className="flex items-center mb-6">
                                    <input type="checkbox" id="remember" className="w-4 h-4 text-indigo-600 bg-slate-800 border-slate-600 rounded focus:ring-indigo-500"/>
                                        <label htmlFor="remember" className="mr-2 text-sm text-slate-300">مرا به خاطر بسپار</label>
                                </div>

                                <button
                                    ref={login_ref}
                                    onClick={check_login}
                                    type="button"
                                    className="btn-primary w-full py-3 px-4 rounded-lg text-white font-medium mb-6">ورود به حساب کاربری</button>


                            </form>

                            <div className="text-center">
                                <p className="text-slate-400 text-sm">
                                    حساب کاربری ندارید؟
                                    <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">ثبت نام کنید</Link>
                                </p>
                            </div>
                        </div>


                    </div>
                </div>
            </main>
        </div>
    );
//     return (
//         <div className="w-screen h-1/1 bg-amber-50 flex items-center justify-center">
//             <div className="h-full flex md:h-fit md:w-fit flex items-center justify-center md:mx-auto rounded-xl shadow-xl/30">
//                 <div className="md:mx-auto md:w-fit w-screen h-full flex md:h-fit flex-1 flex-row-reverse justify-center bg-sky-700 md:rounded-xl ">
//                     <div className="hidden md:flex w-1/2 min-h-full rounded-l-xl flex-1 flex-col justify-center items-center ">
//                         <img className="h-100 object-fill animate-jump rounded-l-xl animate-infinite animate-duration-[10000ms] animate-ease-linear" src={logo}/>
//                     </div>
//                     <div className="h-fit w-1/2 flex md:min-w-100 min-h-full flex-1 flex-col justify-center pt-10 px-6 lg:px-8 text-white">
//                         <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//
//                             <h2 className="text-center text-2xl/9 font-bold tracking-tight">
//                                 ورود
//                             </h2>
//                         </div>
//
//                         <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
//                             <div>
//                                 <label htmlFor="username" className="block text-sm/6 font-medium">
//                                     نام کاربری
//                                 </label>
//                                 <div className="mt-2">
//                                     <input
//                                         ref={username_ref}
//                                         id="username"
//                                         name="username"
//                                         type="text"
//                                         required
//                                         maxLength="15"
//                                         className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
//                                     />
//                                 </div>
//                             </div>
//
//                             <div className="mt-5 mb-5">
//                                 <div className="flex items-center justify-between mb-2">
//                                     <label htmlFor="password" className="block text-sm/6 font-medium">
//                                         رمز عبور
//                                     </label>
//                                     <div className="text-sm">
//                                         <Link className="font-semibold text-gray-300 hover:text-gray-50" to="/forget_password">
//                                             فراموشی رمز عبور
//                                         </Link>
//
//                                     </div>
//
//                                 </div>
//                                 <PasswordInput class_l='z-10 block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6' ref={password_ref} />
//
//                             </div>
//
//                             <div className="mt-2">
//                                 <button
//                                     ref={login_ref}
//                                     onClick={check_login}
//                                     type="button"
//                                     className="flex w-full justify-center rounded-md text-white px-3 py-1.5 text-sm/6 font-semibold bg-green-500 shadow-xs hover:bg-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//                                 >
//                                     ورود
//                                 </button>
//                             </div>
//
//
//                             <div className="mt-4 text-sm/6 text-gray-50">
//                                 <Link to="/register">
//                                     <div className="font-semibold text-indigo-200 hover:text-indigo-50">
//                                         هنوز ثبت نام نکرده ام !
//                                     </div>
//                                 </Link>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//
//
//
// );
}

export default Login;