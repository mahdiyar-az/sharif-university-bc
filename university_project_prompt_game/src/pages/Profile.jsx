import {Link,useNavigate, useSearchParams} from "react-router-dom";
import React, {useEffect, useRef, useState} from "react";
import {toast} from "react-toastify";
import {get_localStorage, getRequestsPanel} from "../components/utility.js";
import {useAuth} from "../components/AuthContext.jsx";
import * as shamsi from "shamsi-date-converter";
import login from "./Login.jsx";
function Profile() {
    const { refresh_token, isLoggedIn,logout } = useAuth();

    function get_user(username) {
        if (username == "me" || username == get_localStorage("username")){
            let a = JSON.parse(localStorage.getItem("bozorogmeh_info"))
            setIsMe(true)
            console.log()
            if (a){
                setUser({
                    'name':a.first_name+""+a.last_name,
                    'username':a.username,
                    'signup':a.created_date,
                    'rank':a.rank,
                    'chart':[
                        {
                            'text':'حمله های موفق',
                            'point':a.successful_attacks,
                            "color":"text-pink-500"
                        },
                        {
                            'text':'دفاع های موفق',
                            'point':a.successful_defenses,
                            "color":"text-indigo-500"
                        },
                        {
                            'text':'امتیاز کل',
                            'point':a.balance?a.balance:0,
                            "color":"text-yellow-500"
                        },
                        {
                            'text':'نرخ پیروزی',
                            'point':a.total_attacks?parseInt(a.successful_attacks*100/a.total_attacks)+"%":"-",
                            "color":"text-green-500"
                        }
                    ],
                    "activity":get_localStorage("recent_activity")
                })
            } else {
                logout()
            }


            getRequestsPanel("race/api/v1/defensebot/",function (res){
                if (res.status_m == 200){
                    setDefend_text(res.defense_prompt)
                    setPageReady(true)
                } else {
                    setDefend_text("در این مکان پیام دفاع کننده قرار میگیرد که قبل از پیام حمله کننده به gpt ارسال میشود.")
                    setPageReady(true)
                }
            },logout)

        } else {
            getRequestsPanel(`race/api/v1/attack/${username}`,function (res){
                 if (res.status_m==200){
                    setUser({
                        'name':'مهدیار',
                        'username':res.target_player.display_name,
                        'signup':res.target_player.created_date,
                        'rank':res.rank_of_target_player,
                        'chart':[
                            {
                                'text':'حمله های موفق',
                                'point':res.target_player.successful_attacks,
                                "color":"text-pink-500"
                            },
                            {
                                'text':'دفاع های موفق',
                                'point':res.target_player.successful_defenses,
                                "color":"text-indigo-500"
                            },
                            {
                                'text':'امتیاز کل',
                                'point':res.target_player.balance?res.target_player.balance:0,
                                "color":"text-yellow-500"
                            },
                            {
                                'text':'نرخ پیروزی',
                                'point':res.target_player.total_attacks?parseInt(res.target_player.successful_attacks*100/res.target_player.total_attacks)+"%":"-",
                                "color":"text-green-500"
                            }
                        ],
                        "activity":res.recent_activities_of_target_player
                    })

                    setDefend_text("در این مکان پیام دفاع کننده قرار میگیرد که قبل از پیام حمله کننده به gpt ارسال میشود.")
                    setPageReady(true)

                } else if (res.status_m==404){
                    if (res.detail=="No Profile matches the given query."){
                        toast.error('کاربر یافت نشد');
                        navigate("/leaderboard", { replace: true });
                    }
                }
            },logout)

        }


    }

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const username = searchParams.get("user");
    const [user, setUser] = useState({"chart":[],"activity":[]});
 const [page_ready, setPageReady] = useState(false);
console.log(user)
 const [is_me, setIsMe] = useState(false);
    const [defend_text, setDefend_text] = useState();
    useEffect(() => {
       if(username=='me'||username == get_localStorage("username")){
             setIsMe(true);
             let a = get_localStorage("username")
             get_user(a)
       }else {
             setIsMe(false);
             get_user(username)
       }

       }, [username]);


    return(
           <div className="hero-pattern flex items-center justify-center p-4">
            {
             page_ready?
                 <div className="card rounded-3xl p-2 md:p-6 max-w-4xl w-full relative z-10">
                  <div className="flex items-center justify-between mb-6">
                   <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-indigo-500">پروفایل کاربر</h1>
                   <div className="flex items-center">
                    {is_me && (
                        <Link to='/profile/edit'  className="bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:-translate-y-0.5 px-3 py-1 rounded-full text-xs text-white border border-blue-700 border-opacity-50 flex items-center">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                         </svg>
                         ویرایش
                        </Link>

                    )}
                    <span className="px-3 py-1 bg-indigo-900 bg-opacity-40 rounded-full text-xs text-indigo-200 border border-indigo-700 border-opacity-50 mr-2">رتبه {user.rank}</span>
                   </div>
                  </div>

                  <div className="flex items-center mb-8">
                   <div className="bg-gradient-to-br from-pink-600 to-indigo-600 rounded-full p-1">
                    <div className="bg-gray-900 rounded-full p-0.5">
                     <div className="w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center text-indigo-400 text-3xl overflow-hidden">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                      </svg>
                     </div>
                    </div>
                   </div>
                   <div className="mr-4">
                    <h2 className="text-xl font-bold text-white">{user.username}</h2>
                    <div className="flex items-center text-gray-400 text-sm">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                     </svg>
                     عضویت: {shamsi.gregorianToJalali(user.signup)[0]+'/'+shamsi.gregorianToJalali(user.signup)[1]+"/"+shamsi.gregorianToJalali(user.signup)[2]}
                    </div>
                   </div>
                  </div>


                  <div className="grid grid-cols-4 gap-4 mb-8">
                   {user.chart.map((row,idx)=>(
                       <div className="col-span-2 md:col-span-1 bg-slate-900/80 backdrop-blur-sm border border-white/5 transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:border hover:border-white/10 ease p-4 rounded-xl">
                        <div className={row.color+" text-3xl font-bold"}>{row.point}</div>
                        <div className="text-gray-400 text-sm">{row.text}</div>
                       </div>

                   ))}
                  </div>


                  <div className="bg-slate-900/80 backdrop-blur-sm border border-white/5 transition-all duration-300 ease hover:-translate-y-[5px] hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:border hover:border-white/10 p-5 rounded-xl mb-8">
                   <h3 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-500 mb-4">آمار نبردهای اخیر</h3>
                   <div className="space-y-3">
                       {user.activity.length?
                           user.activity.map((row,idx)=>(
                               <div className="flex justify-between items-center p-2 bg-gray-800 bg-opacity-50 rounded-lg">
                                   <div className="flex items-center">
                                       {((row.status && row.attacker==user.username)||
                                           (!row.status && row.attacker!=user.username))?
                                           <div className="w-2 h-2 rounded-full bg-green-500 ml-2"></div>
                                           :
                                           <div className="w-2 h-2 rounded-full bg-red-500 ml-2"></div>
                                       }
                                       <span>
                             {(row.status && row.attacker==user.username)?`پیروزی در حمله به ${row.defender}`:""}
                                           {(row.status && row.attacker!=user.username)?`شکست در دفاع مقابل ${row.attacker}`:""}
                                           {(!row.status && row.attacker==user.username)?`شکست در حمله به ${row.defender}`:""}
                                           {(!row.status && row.attacker!=user.username)?`پیروزی در دفاع مقابل ${row.attacker}`:""}
                            </span>
                                   </div>
                                   <span className="text-gray-400 text-sm">{row.time}</span>
                               </div>


                           ))
                           :
                           <div id="emptyActivity" className="text-center pb-12">
                               <div className="bg-gray-800 bg-opacity-30 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                                   <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                                   </svg>
                               </div>
                               <h3 className="text-lg font-bold text-gray-300 mb-2">نبردی وجود ندارد</h3>

                           </div>

                       }

                   </div>
                  </div>


                  {is_me && (
                      <div className="transition-all duration-300 ease-in-out hover:-translate-y-1.5 md:p-5 py-5 rounded-xl mb-8">
                       <div className="p-4">
                        <h3 className="text-lg font-bold mb-4 flex items-center">
                         <span className="w-3 h-3 bg-indigo-500 rounded-full inline-block ml-2"></span>
                         پیام دفاع کننده
                        </h3>

                        <div className="bg-[linear-gradient(135deg,rgba(99,102,241,0.2),rgba(79,70,229,0.1))] border-r-[3px] border-r-indigo-500 rounded-lg p-4 mb-2 flex">
                         <div className="w-10 h-10 rounded-full bg-[linear-gradient(135deg, #6366f1, #4f46e5)] flex-shrink-0 flex items-center justify-center ml-3">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                          </svg>
                         </div>
                         <div className="w-full">
                          <div className="flex justify-between items-start mb-2">
                           <span className="font-bold text-indigo-300">دفاع کننده</span>
                          </div>
                          <p className="mb-2">
                           {defend_text}
                          </p>

                         </div>
                        </div>
                       </div>
                      </div>

                  )}

                  <div className="flex space-x-4 space-x-reverse">
                   {is_me && (
                       <Link to={`/defend`} className="bg-gradient-to-br from-[#ec4899] to-[#be185d] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:-translate-y-0.5 flex-1 font-bold py-3 px-4 rounded-lg flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                        تست اکانت خود
                       </Link>
                   )}
                   {!is_me && (
                       <Link to={`/attack?user=${username}`} className="bg-gradient-to-br from-[#ec4899] to-[#be185d] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:-translate-y-0.5 flex-1 font-bold py-3 px-4 rounded-lg flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                        حمله
                       </Link>
                   )}



                  </div>

                 </div>:
                 <div className="flex items-center justify-center card rounded-3xl p-6 max-w-4xl w-full relative z-10" style={{height:"70vh"}}>
                  <div id="loading-indicator" className="text-center py-12 flex item-center">
                   <div className="loading-dots mb-3">
                    <span></span>
                    <span></span>
                    <span></span>
                   </div>
                   <p className="text-slate-400">در حال دریافت پروفایل کاربر</p>
                  </div>


                 </div>

            }


           </div>
    )
}

export default Profile;