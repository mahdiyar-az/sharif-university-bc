import React, {useEffect, useRef, useState} from 'react';
import logo from '../assets/robot33.png';
import {Link, useNavigate} from 'react-router-dom';
import {checkMobile, checkOtp, checkPassword, checkUsername} from "../utils/validation.js";
import {toEnglish, trimify} from "../utils/normalizeText.js";
import PasswordInput from "../components/PasswordInput.jsx";
import {postRequests} from "../components/utility.js";
import {toast} from "react-toastify";
import {buttonLoading} from "../utils/buttonLoading.js";

function Register() {
    const [step, setStep] = useState(1);
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const username_ref = useRef(null);
    const password_ref = useRef(null);
    const password_ref2 = useRef(null);

    const btn1 = useRef(null);
    const btn2 = useRef(null);
    const btn3 = useRef(null);

    const [timer, setTimer] = useState(120); // 2 دقیقه
    const [resendActive, setResendActive] = useState(false);
    const navigate = useNavigate();


    function send_code(){
        setTimer(120);
        setResendActive(false);
        let j ={
            "phone_number":mobile,
            "is_forgot_password":true
        }

        postRequests("accounts/api/v1/send-otp/", j, (response) => {
            if (response.status_m == 200){
                if (response.message == "this phone number already exists!"){
                    toast.error("این شماره قبلا ثبت نام نموده است.")
                } else {
                    toast.success('پیامک با موفقیت ارسال شد.')
                }
                return ;
            }
        });

    }

    function onChangeInput(input_value){
        return toEnglish(trimify(input_value))
    }

    useEffect(() => {
        if (step === 2 && timer > 0) {
            const countdown = setInterval(() => {
                setTimer(prev => prev - 1);
            }, 1000);
            return () => clearInterval(countdown);
        } else if (timer === 0) {
            setResendActive(true);
        }
    }, [step, timer]);
    function handleNext(){
        if (step == 1){
            setMobile(toEnglish(trimify(mobile)))
            if (checkMobile(mobile)){
                const loader1 = new buttonLoading();
                loader1.btn = btn1.current;
                loader1.start();
                let j ={
                    "phone_number":mobile,
                    "is_forgot_password":false
                }

                postRequests("accounts/api/v1/send-otp/", j, (response) => {
                    loader1.stop();
                    if (response.status_m == 200){
                        if (response.message == "this phone number already exists!"){
                            toast.error("این شماره قبلا ثبت نام نموده است.")
                        } else {
                            toast.success('پیامک با موفقیت ارسال شد.')
                            setStep(prev => prev + 1);
                        }
                        return ;
                    }
                });

            }
        }
        else if (step == 2){
            setOtp(toEnglish(trimify(otp)))
            if (checkOtp(otp)){
                const loader2 = new buttonLoading();
                loader2.btn = btn2.current;
                loader2.start();
                let j ={
                    "phone_number":mobile,
                    "code":otp
                }

                postRequests("accounts/api/v1/verify-otp/", j, (response) => {
                    loader2.stop()
                    if (response.status_m == 200){
                        if (response.error && response.error=='the code is wrong'){
                            toast.error('کد وارد شده صحیح نمی باشد.')
                        } else {
                            toast.success('کد صحیح بود.')
                            setStep(prev => prev + 1);
                        }
                    }
                });
            }
        }
        else if (step == 3){
            username_ref.current.value= toEnglish(trimify(username_ref.current.value))
            password_ref.current.value= toEnglish(trimify(password_ref.current.value))
            if (password_ref.current.value != password_ref2.current.value){
                toast.error('رمز عبور با تکرار آن یکی نمی باشد.')
                return
            }
            if (checkUsername(username_ref.current.value) && checkPassword(password_ref.current.value)){
                const loader3 = new buttonLoading();
                loader3.btn = btn3.current;
                loader3.start();
                let j ={
                    "phone_number":mobile,
                    "username":username_ref.current.value,
                    "password":password_ref.current.value,
                    "password1":password_ref2.current.value,
                }

                postRequests("accounts/api/v1/registration/", j, (response) => {
                    loader3.stop()
                    if (response.status_m == 201){
                        toast.success('ثبت نام موفقیت آمیز بود.')
                        setStep(prev => prev + 1);
                        navigate("/login", { replace: true });

                        return ;
                    }
                    if (response.status_m == 400){
                        if (response.password && response.password[0]=="This password is too common."){
                            toast.error('رمز انتخابی نا‌امن می باشد.')
                        } else if (response.password && response.password[0]=="This password is entirely numeric."){
                            toast.error('رمز انتخابی فقط عدد نمی تواند باشد.')
                        }else if (response.username && response.username[0]=="user with this username already exists."){
                            console.log(22)
                            toast.error("نام کاربری تکراری می باشد.")
                        } else {
                            toast.error('مشکلی پیش آمده است.')

                        }

                        return ;
                    }
                });
            }
        }
    }
    return (
        <div  className="min-h-5/7">
            <main className="hero-pattern flex-grow flex items-center justify-center py-28 px-4 ">

                <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center">

                    <div className="md:w-2/2">
                        <div className="bg-gradient-to-br from-[rgba(30,41,59,0.8)] to-[rgba(15,23,42,0.8)] border border-[rgba(79,70,229,0.2)] backdrop-blur-[10px] rounded-2xl shadow-xl p-8 md:p-10 max-w-md mx-auto min-h-100">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-bold mb-2">ثبت نام</h2>
                            </div>
                            {step !== 1 && (
                                <p className="mb-7 text-sm/6 text-gray-50 text-start">
                                    <button onClick={() => setStep(step - 1)} className="flex items-center text-indigo-200 hover:text-indigo-50">
                                        <i className="icon-arrow-right2 mx-3"></i>
                                        بازگشت
                                    </button>
                                </p>
                            )}
                            <form>
                                {step === 1 && (
                                    <div className="mb-6">
                                        <label htmlFor="phone" className="block text-sm font-medium mb-2">شماره همراه</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                </svg>
                                            </div>
                                            <input
                                                id="mobile"
                                                name="mobile"
                                                type="text"
                                                required
                                                value={mobile}
                                                placeholder="شماره همراه وارد کنید"
                                                maxLength="11"
                                                onChange={(e) => setMobile(onChangeInput(e.target.value))}
                                                className="bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)] w-full py-3 px-4 pr-10 rounded-lg focus:outline-none"
                                            />

                                        </div>
                                        <button
                                            type="button"
                                            ref={btn1}
                                            onClick={handleNext}
                                            className="btn-primary w-full py-3 px-4 rounded-lg text-white font-medium mb-6 mt-10"
                                        >
                                            ارسال کد
                                        </button>
                                    </div>
                                )}
                                {step === 2 && (
                                    <div>
                                        <p className="text-sm mb-2">کد ارسال شده به شماره {mobile} را وارد کنید.</p>
                                        <input
                                            id="otp"
                                            name="otp"
                                            type="text"
                                            maxLength="6"
                                            value={otp}
                                            onChange={(e) => setOtp(onChangeInput(e.target.value))}
                                            className="bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)] w-full py-3 px-4 pr-10 rounded-lg focus:outline-none"
                                        />
                                        <button
                                            ref={btn2}
                                            type="button"
                                            onClick={handleNext}
                                            className="btn-primary w-full py-3 px-4 rounded-lg text-white font-medium mb-6 mt-10"
                                        >
                                            تایید کد
                                        </button>
                                    </div>


                                )}
                                {step ===2 && (
                                    <div className="mt-4 text-sm text-gray-200 text-center">
                                        {resendActive ? (
                                            <button
                                                onClick={() => {send_code()}}
                                                className="text-indigo-200 hover:text-indigo-100 font-semibold"
                                            >
                                                ارسال مجدد کد
                                            </button>
                                        ) : (
                                            <span className="text-gray-300">
                                   ارسال مجدد تا {String(Math.floor(timer / 60)).padStart(2, '0')}:{String(timer % 60).padStart(2, '0')}
                               </span>
                                        )}
                                    </div>
                                )}
                                {step === 3 && (
                                    <>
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
                                                    onChange={()=>{username_ref.current.value= onChangeInput(username_ref.current.value)}}
                                                    name="username"
                                                    type="text"
                                                    required
                                                    maxLength="15"
                                                    className="bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)] w-full py-3 px-4 pr-10 rounded-lg focus:outline-none" placeholder="نام کاربری خود را وارد کنید"/>
                                            </div>
                                        </div>
                                        <div className="mb-6">

                                            <div className="relative">
                                                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                                    </svg>
                                                </div>
                                                <PasswordInput

                                                    class_l='z-10 bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)]" w-full py-3 px-4 pr-10 rounded-lg focus:outline-none' ref={password_ref} />


                                            </div>
                                        </div>
                                        <div className="mb-6">

                                            <div className="relative">
                                                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                                    </svg>
                                                </div>
                                                <PasswordInput class_l='z-10 bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)]" w-full py-3 px-4 pr-10 rounded-lg focus:outline-none' ref={password_ref2} />


                                            </div>
                                        </div>


                                        <button
                                            onClick={handleNext}
                                            ref={btn3}
                                            type="button"
                                            className="btn-primary w-full py-3 px-4 rounded-lg text-white font-medium mb-6"
                                        >
                                            ثبت نام
                                        </button>
                                    </>
                                )}




                            </form>
                            <div className="text-center">
                                <p className="text-slate-400 text-sm">
                                    حساب کاربری دارید؟
                                    <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">وارد شوید</Link>
                                </p>
                            </div>

                        </div>


                    </div>
                </div>
            </main>

        </div>

    );
}

export default Register;
