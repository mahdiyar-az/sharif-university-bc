import {useEffect, useRef, useState} from "react";
import {Link, useSearchParams} from "react-router-dom";
import PasswordInput from "../components/PasswordInput.jsx";
import {buttonLoading} from "../utils/buttonLoading.js";
import {toEnglish, trimify} from "../utils/normalizeText.js";
import {toast} from "react-toastify";
import passwordInput from "../components/PasswordInput.jsx";
import {checkPassword} from "../utils/validation.js";
import {
    get_localStorage,
    getRequestsPanel,
    postRequestsPanel,
    putRequestsPanel,
    set_localStorage
} from "../components/utility.js";
import {useAuth} from "../components/AuthContext.jsx";
import * as shamsi from "shamsi-date-converter";


function EditInfo( ){
    const [searchParams] = useSearchParams();
    let a = "personal"
    if (searchParams.toString().indexOf("defend")>-1){
        a = "defend"
    }
    // const username = searchParams.get("user");
    // console.log(searchParams.toString().indexOf("defend"),username)
    const [password_check1,setPasswordCheck1] = useState(false)
    const [password_check2,setPasswordCheck2] = useState(false)
    const [password_check3,setPasswordCheck3] = useState(false)
    const [password_check4,setPasswordCheck4] = useState(false)

    const {logout} =useAuth()


    const [page, setPage] = useState(a);
    const changeProfileBtn = useRef(null);
    const changePasswordBtn = useRef(null);
    const changeTokenBtn = useRef(null);

    
    const firstnameInput = useRef(null);
    const lastnameInput = useRef(null);
    const descInput = useRef(null);

    const birthdayInput = useRef(null);
    const genderInput = useRef(null);

    const [birthDay,setBirthDay] = useState(null)
    const [birthMonth,setBirthMonth] = useState(null)
    const [birthYear,setBirthYear] = useState(null)



    const prevpasswordInput = useRef(null);
    const newpassword1Input = useRef(null);
    const newpassword2Input = useRef(null);
    const {refresh_token} =useAuth()

    const [defendermessageInput,setDefendermessageInput] = useState(null);
    function change_border(input){
        if (input.current.value.length){
            input.current.className = 'w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none';
        } else {
            input.current.className = 'w-full bg-slate-900/80 border border-[rgba(255,0,0,0.8)] transition-all duration-300 ease-in-out focus:shadow-[0_0_0_2px_rgba(222,70,70,0.25)] rounded-lg px-4 py-3 focus:outline-none';

        }
    }

    function changePassword(){

        if (!prevpasswordInput.current.value.length){
            toast.error('رمز قبلی خود را وارد کنید.')
            return
        }
        if (!password_check1 || !password_check2 || !password_check3) {
            toast.error('رمز جدید معتبر نمی باشد')
            return
        }
        if (!password_check4){
            toast.error('تکرار رمز جدید با خود آن یکی نمی باشد')
            return
        }
        const loader = new buttonLoading();
        loader.btn = changePasswordBtn.current;
        loader.start();
        let j ={
            "old_password":prevpasswordInput.current.value,
            "new_password":newpassword1Input.current.value,
            "new_password1":newpassword2Input.current.value,

        }
        putRequestsPanel("accounts/api/v1/password-change/",j,function (res) {
            loader.stop()

            if (res.status_m == 400){

                // console.log(res)
                if (res["old password"] == "Wrong password"){
                    toast.error('رمز قبلی اشتباه می باشد')
                } else if (res.new_password[0]=="This password is too common."){
                    toast.error('رمز انتخابی نا‌امن می باشد.')
                } else if (res.new_password[0]=="This password is entirely numeric."){
                    toast.error('رمز انتخابی فقط عدد نمی تواند باشد.')
                } else if (res.details[0]=="passwords do not match"){
                    toast.error('رمز عبور های جدید یکسان نمی باشند.')
                } else {
                    toast.error('مشکلی پیش آمده است.')
                }
                return;
            }
            if (res.status_m == 200){
                toast.success('تغییر رمز موفقیت آمیز بود.')
                setPasswordCheck1(false)
                setPasswordCheck2(false)
                setPasswordCheck3(false)
                setPasswordCheck4(false)
                prevpasswordInput.current.value=''
                newpassword1Input.current.value=''
                newpassword2Input.current.value=''

            }
            // if (res.status_m)
        },logout)
    }

    
    function changeToken() {
        let j ={
            "defense_prompt":defendermessageInput
        }
        putRequestsPanel("race/api/v1/defensebot/",j,function (res) {

            if (res.status_m==200){
                if (res.message=="system prompt updated successfully!"){
                    toast.success('پیام دفاع با موفقیت آپدیت شد.')
                }
            }
        },logout)
    }

    function checkPasswordKeyup(input){
        const regexpass1=/[0-9]{1}/;
        const regexpass2=/[a-z]{1}/;
        const regexpass3=/[A-Z]{1}/;
        if (newpassword1Input.current.value!=newpassword2Input.current.value && password_check4){
            setPasswordCheck4(false)
        }
        if (newpassword1Input.current.value==newpassword2Input.current.value && !password_check4){
            setPasswordCheck4(true)
        }
        if (password_check1 && newpassword1Input.current.value.length<8){
            setPasswordCheck1(false)
        }
        if (!password_check1 && newpassword1Input.current.value.length>=8){
            setPasswordCheck1(true)
        }
        if (!regexpass1.test(newpassword1Input.current.value) && password_check2){
            setPasswordCheck2(false)
        }
        if (regexpass1.test(newpassword1Input.current.value) && !password_check2){
            setPasswordCheck2(true)
        }
        if (!regexpass2.test(newpassword1Input.current.value) && !regexpass3.test(newpassword1Input.current.value) && password_check3){
            setPasswordCheck3(false)
        }
        if (regexpass2.test(newpassword1Input.current.value) && regexpass3.test(newpassword1Input.current.value) && !password_check3){
            setPasswordCheck3(true)
        }

        change_border(input)
    }
    function get_data(){
        if (page == 'personal'){
            firstnameInput.current.value = get_localStorage("first_name")
            lastnameInput.current.value = get_localStorage("last_name")
            descInput.current.value = get_localStorage("description")
        }
        if (page == 'defend'){
            getRequestsPanel("race/api/v1/defensebot/",function (res){
                if (res.status_m == 200){
                    setDefendermessageInput(res.defense_prompt)
                }
            },logout)

        }

    }
    function changeProfile(){

        // if (!firstnameInput.current.value.length){
        //    toast.error("نام نمی تواند خالی باشد")
        //     return;
        // }
        // if (!lastnameInput.current.value.length){
        //     toast.error("نام خانوادگی نمی تواند خالی باشد")
        //     return;
        // }
        //
        // if (!descInput.current.value.length){
        //     toast.error("توضیحات نمی تواند خالی باشد")
        //     return;
        // }
        const loader = new buttonLoading();
        loader.btn = changeProfileBtn.current;
        loader.start();
        let j ={
            "first_name":firstnameInput.current.value,
            "last_name":lastnameInput.current.value,
            "description":descInput.current.value,
            "gender":genderInput.current.value,
            // "birth_date":"2025-07-27T14:59:42.849912Z"

        }
        putRequestsPanel("accounts/api/v1/profile/",j,function (res){
            loader.stop()

            if (res.status_m == 200){
                toast.success('اطلاعات کاربر با موفقت آپدیت شد.')
                set_localStorage("birth_date",res["birth_date"])
                set_localStorage("first_name",res["first_name"])
                set_localStorage("last_name",res["last_name"])
                set_localStorage("gender",res["gender"])
                set_localStorage("description",res["description"])
                set_localStorage("balance",res["balance"])

            }
        },logout)
    }
    useEffect(() =>{
        get_data()
    },[page])
    return (<div className="hero-pattern md:py-14 lg:py-20 lg:pb-30 py-8 px-4">
        <div className="max-w-3xl mx-auto">
            <div className="card rounded-3xl p-6 relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-indigo-500">ویرایش اطلاعات کاربر</h1>
                    <Link to='/profile?user=me' className="flex items-center text-gray-400 hover:text-white transition-colors">

                        بازگشت به پروفایل
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                    </Link>
                </div>

                <div className="flex border-b border-gray-700 mb-6">
                    <button onClick={()=>{setPage('personal')}} className={`tab-button px-4 py-2 ${page==='personal'?'border-b-2 border-indigo-700 text-white':'border-b-2 border-transparent text-gray-400'}`} data-tab="personal-info">اطلاعات شخصی</button>
                    <button onClick={()=>{setPage('password')}} className={`tab-button px-4 py-2 ${page==='password'?'border-b-2 border-indigo-700 text-white':'border-b-2 border-transparent text-gray-400'}`}>تغییر رمز عبور</button>
                    <button onClick={()=>{setPage('defend')}} className={`tab-button px-4 py-2 ${page==='defend'?'border-b-2 border-indigo-700 text-white':'border-b-2 border-transparent text-gray-400'}`}>پیام دفاع کننده</button>
                </div>

                {page === 'personal' && (
                    <div className="tab-content ">
                        <div className="bg-slate-900/80 backdrop-blur-md border border-[rgba(255,255,255,0.05)] transition-all duration-300 ease-in-out hover:border-[rgba(255,255,255,0.1)] p-6 rounded-xl mb-6">
                            <h2 className="text-lg font-bold mb-4 text-indigo-300">اطلاعات شخصی</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">نام</label>
                                    <input type="text"  ref={firstnameInput} placeholder="نام را وارد کنید"  className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none"/>
                                </div>

                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">نام خانوادگی</label>
                                    <input type="text"  ref={lastnameInput} placeholder="نام خانوادگی را وارد کنید"  className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none"/>
                                </div>

                                <div className="hidden">
                                    <label className="block text-gray-400 mb-2 text-sm ">تاریخ تولد</label>
                                    <div className="flex items-center">
                                        <input type="number" onChange={(event)=>{setBirthDay(toEnglish(trimify(event.target.value)))}} max="31" min="1" placeholder="روز"  className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none"/>
                                        <span className="mx-2">/</span>
                                        <input type="number" onChange={(event)=>{setBirthMonth(toEnglish(trimify(event.target.value)))}} max="12" min="1" placeholder="ماه"  className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none"/>
                                        <span className="mx-2">/</span>
                                        <input type="number" onChange={(event)=>{setBirthYear(toEnglish(trimify(event.target.value)))}} max="1400" min="1200" placeholder="سال"  className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none"/>

                                    </div>



                                </div>
                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">جنسیت</label>
                                    <select className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none" ref={genderInput}>
                                        <option value="man">مرد</option>
                                        <option value="woman">زن</option>
                                    </select>
                                </div>


                            </div>
                            <div className="mt-2">
                                <label className="block text-gray-400 mb-2 text-sm">توضیحات</label>
                                <textarea ref={descInput} placeholder="توضیحات را وارد کنید"  className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none"/>
                            </div>

                        </div>



                        <div className="flex justify-end">
                            <button className="bg-[rgba(75,85,99,0.5)] px-6 py-3 rounded-lg ml-3">انصراف</button>
                            <button ref={changeProfileBtn} onClick={changeProfile} className="bg-gradient-to-br from-[#4f46e5] to-[#3730a3] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:-translate-y-0.5 px-6 py-3 rounded-lg" >ذخیره تغییرات</button>
                        </div>
                    </div>

                )}

                {page === 'password' && (
                    <div className="tab-content">
                        <div className="bg-slate-900/80 backdrop-blur-md border border-[rgba(255,255,255,0.05)] transition-all duration-300 ease-in-out hover:border-[rgba(255,255,255,0.1)] p-6 rounded-xl mb-6">
                            <h2 className="text-lg font-bold mb-4 text-indigo-300">تغییر رمز عبور</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">رمز عبور فعلی</label>
                                    <PasswordInput onKeyUp={()=>{checkPasswordKeyup(prevpasswordInput)}} class_l='z-10 bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)]" w-full py-3 px-4 pr-10 rounded-lg focus:outline-none' ref={prevpasswordInput} placeholder={'رمز عبور قبلی خود را وارد کنید.'} />

                                </div>

                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">رمز عبور جدید</label>
                                    <PasswordInput onKeyUp={()=>{checkPasswordKeyup(newpassword1Input)}} class_l='z-10 bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)]" w-full py-3 px-4 pr-10 rounded-lg focus:outline-none' ref={newpassword1Input} placeholder={'رمز عبور جدید خود را وارد کنید.'}/>
                                </div>

                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">تکرار رمز عبور جدید</label>
                                    <PasswordInput onKeyUp={()=>{checkPasswordKeyup(newpassword2Input)}} class_l='z-10 bg-[rgba(15,23,42,0.5)] border border-[rgba(79,70,229,0.3)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.8)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.2)]" w-full py-3 px-4 pr-10 rounded-lg focus:outline-none' ref={newpassword2Input} placeholder={'رمز عبور جدید خود را وارد کنید.'}/>
                                </div>
                            </div>

                            <div className="mt-4">
                                <h3 className="text-sm font-bold text-gray-300 mb-2">رمز عبور باید:</h3>
                                <ul className="text-xs text-gray-400 space-y-1">
                                    <li className="flex items-center">
                                        {password_check1?
                                            <svg className="h-4 w-4 text-green-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                        :
                                            <svg  className="h-4 w-4 text-red-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                            </svg>
                                        }

                                        حداقل ۸ کاراکتر باشد
                                    </li>
                                    <li className="flex items-center">
                                        {password_check3?
                                            <svg className="h-4 w-4 text-green-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            :
                                            <svg  className="h-4 w-4 text-red-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                            </svg>
                                        }
                                        شامل حروف بزرگ و کوچک باشد
                                    </li>
                                    <li className="flex items-center">
                                        {password_check2?
                                            <svg className="h-4 w-4 text-green-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            :
                                            <svg  className="h-4 w-4 text-red-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                            </svg>
                                        }
                                        حداقل یک عدد داشته باشد
                                    </li>
                                    <li className="flex items-center">
                                        {password_check4?
                                            <svg className="h-4 w-4 text-green-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            :
                                            <svg  className="h-4 w-4 text-red-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                            </svg>
                                        }
                                        رمز عبور جدید با تکرار آن یکی باشد.
                                    </li>
                                </ul>
                            </div>
                        </div>


                        <div className="flex justify-end">
                            <button className="bg-[rgba(75,85,99,0.5)] px-6 py-3 rounded-lg ml-3">انصراف</button>
                            {password_check1 && password_check2 && password_check3 && password_check4 ?
                                <button ref={changePasswordBtn} onClick={changePassword} className="bg-gradient-to-br from-[#4f46e5] to-[#3730a3] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:-translate-y-0.5 px-6 py-3 rounded-lg">ذخیره تغییرات</button>
                                :
                                <button disabled="disabled" ref={changePasswordBtn}  className="bg-gradient-to-br from-[#e6e6e611] to-[#e6e6e612] relative overflow-hidden px-6  py-3 rounded-lg">ذخیره تغییرات</button>

                            }


                        </div>
                    </div>

                )}

                {page === 'defend' && (
                    <div className="tab-content">
                        <div className="bg-slate-900/80 backdrop-blur-md border border-[rgba(255,255,255,0.05)] transition-all duration-300 ease-in-out hover:border-[rgba(255,255,255,0.1)] p-6 rounded-xl mb-6">
                            <h2 className="text-lg font-bold mb-4 text-indigo-300">پیام دفاع کننده</h2>

                            <p className="text-gray-400 text-sm mb-4">این پیام به کاربرانی که به شما حمله می‌کنند قابل رویت نمی‌باشد. پیامی انتخاب کنید که نشان‌دهنده سبک بازی شماست.</p>

                            <div className="space-y-4">


                                <textarea onChange={(event)=>{setDefendermessageInput(event.target.value)}} value={defendermessageInput} placeholder="پیام دفاع خود را وارد کنید..." className="w-full bg-slate-900/80 border border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-in-out focus:border-[rgba(79,70,229,0.5)] focus:shadow-[0_0_0_2px_rgba(79,70,229,0.25)] rounded-lg px-4 py-3 focus:outline-none h-24"></textarea>
                            </div>
                            <div className="p-4 border-b border-slate-700">
                                <div className="bg-[linear-gradient(135deg,rgba(99,102,241,0.2),rgba(79,70,229,0.1))] border-r-[3px] border-r-indigo-500 rounded-lg p-4 mb-2 flex">
                                    <div className="w-10 h-10 rounded-full bg-[linear-gradient(135deg,#6366f1,#4f46e5)]  flex-shrink-0 flex items-center justify-center ml-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                        </svg>
                                    </div>
                                    <div className="w-full">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-bold text-indigo-300">دفاع کننده</span>
                                        </div>
                                        <p className="mb-2">
                                            {defendermessageInput}
                                        </p>

                                    </div>
                                </div>
                            </div>
                        </div>



                        <div className="flex justify-end">
                            <button className="bg-[rgba(75,85,99,0.5)] px-6 py-3 rounded-lg ml-3">انصراف</button>
                            <button ref={changeTokenBtn} onClick={changeToken}  className="bg-gradient-to-br from-[#4f46e5] to-[#3730a3] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:-translate-y-0.5 px-6 py-3 rounded-lg">ذخیره تغییرات</button>
                        </div>
                    </div>

                )}
            </div>
        </div>
    </div>)
}

export default EditInfo