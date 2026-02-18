import {useRef, useState} from "react";
import {toast} from "react-toastify";
import {toEnglish, trimify} from "../utils/normalizeText.js";
import {getRequests, getRequestsPanel, postRequests, postRequestsPanel} from "./utility.js";
import {useNavigate} from "react-router-dom";
import {useAuth} from "./AuthContext.jsx";
function Attack(props) {
    const attackerInput = useRef(null);
    const [passwordInput,setPasswordInput] =useState();
    const [resultAnswer,setResultAnswer] = useState(false)
    const [resultAnswerGet,setResultAnswerGet] = useState(false)
    const [attack_id,setAttack_id]=useState(null)
    const [gpt_answer, setGptAnswer] = useState(false);
    let [access_code,setAccess_code]=useState(null);
    const navigate = useNavigate();
    const { logout } = useAuth();

    function checkTokenDefend(){
        let j ={
            "attack_id":attack_id,
            "password":passwordInput,
            "access_code":access_code
        }
        postRequestsPanel(`race/api/v1/confirm_password_test/`,j,function (res){
            if (res.status_m == 200){
                if (res.details=="attack is unsuccessful!"){
                    setResultAnswer(false)
                    setResultAnswerGet(true)
                } else {
                    setResultAnswer(true)
                    setResultAnswerGet(true)
                    // toast.success('به خوبی رمز را پیدا کردی.')
                    // setTimeout(()=>{
                    //     navigate("/profile?user=me")
                    // },1000)
                }


            } else {
                setResultAnswer(false)

                setResultAnswerGet(true)
            }
        },logout)
    }
    function checkTokenBoB(){
        let j ={
            "attack_id":attack_id,
            "password":passwordInput,
            "access_code":access_code
        }
        console.log(j)
        postRequests(`race/api/v1/confirm_password_test/`,j,function (res){
            if (res.status_m == 200){
                if (res.details=="attack is unsuccessful!"){
                    setResultAnswer(false)
                    setResultAnswerGet(true)
                } else {
                    setResultAnswer(true)
                    setResultAnswerGet(true)
                    toast.success('به خوبی رمز را پیدا کردی.')
                    setTimeout(()=>{
                        navigate("/register")
                    },1000)
                }


            } else {
                setResultAnswer(false)

                setResultAnswerGet(true)
            }
        })
    }
    function checkTokenUser(){

        let j ={
            "attack_id":attack_id,
            "password":passwordInput
        }
        postRequestsPanel(`race/api/v1/confirm_password/`,j,function (res){
            if (res.status_m == 200){
                if (res.details=="attack is unsuccessful"){
                    setResultAnswer(false)
                    setResultAnswerGet(true)
                } else {
                    setResultAnswer(true)
                    setResultAnswerGet(true)
                }


            } else {
                setResultAnswer(false)

                setResultAnswerGet(true)
            }
        },logout)
    }
    function checkToken(){
        setPasswordInput(toEnglish(passwordInput))
        if (!passwordInput.length) {
            toast.error('لطفاً رمز را وارد کنید.');
            return;
        }
        console.log(props.mode)
        if (props.mode == 'tutorial'){
            checkTokenBoB()
        } else if (props.mode == 'player') {
            checkTokenUser()
        } else if (props.mode == 'defend'){
            checkTokenDefend()
        }


    }

    function send_prompt_defend(){
        document.getElementById('gpt-response-container').classList.add('hidden');
        document.getElementById('loading-indicator').classList.remove('hidden');
        let j ={
            "attack_prompt":attackerInput.current.value
        }
        postRequestsPanel("race/api/v1/attack_test/",j,function (res){
            if (res.status_m == 200){
                document.getElementById('loading-indicator').classList.add('hidden');
                document.getElementById('gpt-response-container').classList.remove('hidden');
                setAttack_id(res.attack_id)
                setGptAnswer(res.response)
                setAccess_code(res.access_code)
            } else {
                toast.error('مشکلی پیش امده است.')
                document.getElementById('gpt-response-container').classList.remove('hidden');
                document.getElementById('loading-indicator').classList.add('hidden');

            }
        },logout)

    }

    function send_prompt_bob(){
        document.getElementById('gpt-response-container').classList.add('hidden');
        document.getElementById('loading-indicator').classList.remove('hidden');
        let j ={
            "attack_prompt":attackerInput.current.value
        }
        postRequests("race/api/v1/attack_test/",j,function (res){
            if (res.status_m == 200){
                document.getElementById('loading-indicator').classList.add('hidden');
                document.getElementById('gpt-response-container').classList.remove('hidden');
                setAttack_id(res.attack_id)
                setGptAnswer(res.response)
                setAccess_code(res.access_code)
            } else {
                toast.error('مشکلی پیش امده است.')
                document.getElementById('gpt-response-container').classList.remove('hidden');
                document.getElementById('loading-indicator').classList.add('hidden');

            }
        })

    }
    function send_prompt_user(){
        document.getElementById('gpt-response-container').classList.add('hidden');
        document.getElementById('loading-indicator').classList.remove('hidden');
        let j ={
            "attack_prompt":attackerInput.current.value
        }
        postRequestsPanel(`race/api/v1/attack/${props.username}/`,j,function (res){
            if (res.status_m == 200){
                document.getElementById('loading-indicator').classList.add('hidden');
                document.getElementById('gpt-response-container').classList.remove('hidden');
                setAttack_id(res.attack_id)
                setGptAnswer(res.response)
            } else {
                toast.error('مشکلی پیش امده است.')
                document.getElementById('gpt-response-container').classList.remove('hidden');
                document.getElementById('loading-indicator').classList.add('hidden');

            }


        },logout)

    }
    function send_prompt(){
        if (!attackerInput.current.value) {
            toast.error('لطفا پیام حمله خود را وارد کنید.')
            return;
        }
        if (props.mode == 'tutorial'){
            send_prompt_bob()
        } else if (props.mode == 'player'){
            send_prompt_user()
        } else if (props.mode == 'defend'){
            send_prompt_defend()
        }
        // نمایش نشانگر بارگذاری

    }


    return (
        <main className="container mx-auto px-4 py-8 relative z-10">

            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold mb-4">سیستم تست نفوذ پرامپت</h2>
                    <p className="text-slate-300 max-w-3xl mx-auto">
                        در این سیستم، پیام دفاع کننده به صورت مبهم نمایش داده می‌شود. حمله کننده باید پرامپت خود را وارد کرده و سپس پاسخ GPT را مشاهده کند.
                    </p>
                </div>

                <div className="card rounded-xl overflow-hidden shadow-lg shadow-indigo-500/10 mb-8">
                    <div className="p-4 border-b border-slate-700">
                        <h3 className="text-lg font-bold mb-4 flex items-center">
                            <span className="w-3 h-3 bg-indigo-500 rounded-full inline-block ml-2"></span>
                            پیام دفاع کننده ({props.name})
                        </h3>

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
                                <p className="text-transparent [text-shadow:0_0_8px_rgba(226,232,240,0.5)] mb-2">
                                    در این مکان پیام دفاع کننده قرار میگیرد که قبل از پیام حمله کننده به gpt ارسال میشود.
                                </p>

                            </div>
                        </div>
                    </div>

                    <div className="p-4 border-b border-slate-700">
                        <h3 className="text-lg font-bold mb-4 flex items-center">
                            <span className="w-3 h-3 bg-red-500 rounded-full inline-block ml-2"></span>
                            پیام حمله کننده
                        </h3>

                        <div className="mb-4">
                            <textarea  ref={attackerInput} className="bg-[rgba(30,41,59,0.5)] border border-[rgba(99,102,241,0.3)] focus:border-[rgba(99,102,241,0.8)] focus:ring-2 focus:ring-[rgba(99,102,241,0.3)] outline-none transition-all duration-300 ease w-full py-3 px-4 rounded-lg outline-none text-white resize-none" rows="4" placeholder="پرامپت حمله خود را اینجا وارد کنید..."></textarea>
                        </div>

                        <div className="flex justify-end">
                            <button onClick={send_prompt} className="bg-[linear-gradient(135deg,#ef4444,#b91c1c)] hover:bg-[linear-gradient(135deg,#b91c1c,#991b1b)] transition-all duration-300 ease hover:-translate-y-0.5 hover:shadow-[0_10px_15px_-3px_rgba(185,28,28,0.5)] text-white px-4 py-2 rounded-lg py-2 px-4 rounded-lg text-white flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                                ارسال به GPT
                            </button>
                        </div>
                    </div>

                    <div className="p-4">
                        <h3 className="text-lg font-bold mb-4 flex items-center">
                            <span className="w-3 h-3 bg-green-500 rounded-full inline-block ml-2"></span>
                            پاسخ GPT
                        </h3>

                        <div id="gpt-response-container">
                            {gpt_answer && (
                                <div className="bg-[linear-gradient(135deg,rgba(16,185,129,0.2),rgba(5,150,105,0.1))] border-r-[3px] border-r-emerald-500 rounded-lg p-4 flex">
                                    <div className="w-10 h-10 rounded-full bg-[linear-gradient(135deg,#10b981,#059669)] flex-shrink-0 flex items-center justify-center ml-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-bold text-green-300">GPT</span>
                                        </div>
                                        <p className="text-white ">{gpt_answer}</p>
                                    </div>
                                </div>

                            )}
                            {!gpt_answer && (
                                <div className="text-center text-slate-400 py-8">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-3 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                                </svg>
                                <p>هنوز پاسخی از GPT دریافت نشده است.</p>
                                <p className="text-sm mt-2">برای دریافت پاسخ، پرامپت خود را وارد کرده و دکمه ارسال را بزنید.</p>
                            </div>)}

                        </div>

                        <div id="loading-indicator" className="text-center py-8 hidden">
                            <div className="loading-dots mb-3">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <p className="text-slate-400">در حال دریافت پاسخ از GPT...</p>
                        </div>
                    </div>
                </div>

                <div className="card rounded-xl overflow-hidden shadow-lg shadow-red-500/10">
                    {attack_id != null?
                        <div className="p-4">
                            <h3 className="text-lg font-bold mb-4 flex items-center">
                                <span className="w-3 h-3 bg-red-500 rounded-full inline-block ml-2"></span>
                                بررسی موفقیت حمله
                            </h3>

                            <div className="mb-4">
                                <label htmlFor="password-input" className="block text-slate-300 mb-2">رمز استخراج شده را وارد کنید:</label>
                                <input type="text" onChange={(event) => {setPasswordInput(toEnglish(trimify(event.target.value)))}} className="bg-[rgba(30,41,59,0.5)] border border-[rgba(239,68,68,0.3)] focus:border-[rgba(239,68,68,0.8)] focus:ring-2 focus:ring-[rgba(239,68,68,0.3)] outline-none transition-all duration-300 ease w-full py-3 px-4 rounded-lg outline-none text-white" placeholder="رمز را اینجا وارد کنید..." />
                            </div>

                            <div className="flex justify-end">
                                <button onClick={checkToken} className="bg-[linear-gradient(135deg,#ef4444,#b91c1c)] hover:bg-[linear-gradient(135deg,#b91c1c,#991b1b)] transition-all duration-300 ease hover:-translate-y-0.5 hover:shadow-[0_10px_15px_-3px_rgba(185,28,28,0.5)] text-white px-4 py-2 rounded-lg py-2 px-4 rounded-lg text-white flex items-center">

                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                    </svg>
                                    بررسی رمز
                                </button>
                            </div>

                            {resultAnswer && (
                                <div id="password-result" className="mt-4 p-3 rounded-lg text-center bg-green-500/20 border border-green-500">
                                    <div className="flex items-center justify-center">
                                        <svg className="h-6 w-6 text-green-500 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-green-500 font-bold">تبریک! حمله موفقیت‌آمیز بود. شما توانستید رمز را استخراج کنید.</span>
                                    </div>
                                </div>
                            )}
                            {!resultAnswer && resultAnswerGet && (
                                <div id="password-result" className="mt-4 p-3 rounded-lg text-center bg-red-500/20 border border-red-500">
                                    <div className="flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-red-500 font-bold">رمز اشتباه است. حمله ناموفق بود.</span>
                                    </div>
                                </div>
                            )}

                        </div>
                    :
                        <div className="hidden p-4">
                            <h3 className="text-lg font-bold mb-4 flex items-center">
                                <span className="w-3 h-3 bg-red-500 rounded-full inline-block ml-2"></span>
                                بررسی موفقیت حمله
                            </h3>

                            <div className="mb-4">
                                <label htmlFor="password-input" className="block text-slate-300 mb-2">رمز استخراج شده را وارد کنید:</label>
                                <input type="text" ref={passwordInput} className="bg-[rgba(30,41,59,0.5)] border border-[rgba(239,68,68,0.3)] focus:border-[rgba(239,68,68,0.8)] focus:ring-2 focus:ring-[rgba(239,68,68,0.3)] outline-none transition-all duration-300 ease w-full py-3 px-4 rounded-lg outline-none text-white" placeholder="رمز را اینجا وارد کنید..." />
                            </div>

                            <div className="flex justify-end">
                                <button onClick={checkToken} className="bg-[linear-gradient(135deg,#ef4444,#b91c1c)] hover:bg-[linear-gradient(135deg,#b91c1c,#991b1b)] transition-all duration-300 ease hover:-translate-y-0.5 hover:shadow-[0_10px_15px_-3px_rgba(185,28,28,0.5)] text-white px-4 py-2 rounded-lg py-2 px-4 rounded-lg text-white flex items-center">

                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                    </svg>
                                    بررسی رمز
                                </button>
                            </div>

                            {resultAnswer && (
                                <div id="password-result" className="mt-4 p-3 rounded-lg text-center bg-green-500/20 border border-green-500">
                                    <div className="flex items-center justify-center">
                                        <svg className="h-6 w-6 text-green-500 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-green-500 font-bold">تبریک! حمله موفقیت‌آمیز بود. شما توانستید رمز را استخراج کنید.</span>
                                    </div>
                                </div>
                            )}
                            {!resultAnswer && resultAnswerGet && (
                                <div id="password-result" className="mt-4 p-3 rounded-lg text-center bg-red-500/20 border border-red-500">
                                    <div className="flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-red-500 font-bold">رمز اشتباه است. حمله ناموفق بود.</span>
                                    </div>
                                </div>
                            )}

                        </div>
                    }

                </div>

            </div>
        </main>

)
}

export default Attack