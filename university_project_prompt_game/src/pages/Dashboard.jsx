import React, { useEffect, useRef, useState } from "react";
import {Link, useLocation, useNavigate} from "react-router-dom";
// import '../styles/home.css'
import Chart from "chart.js/auto";
import {get_localStorage, getRequestsPanel, set_localStorage} from "../components/utility.js";
import {useAuth} from "../components/AuthContext.jsx";
import * as shamsi from "shamsi-date-converter";
import moment from "moment";



const Dashboard = () => {
    const { logout, isLoggedIn } = useAuth();
    let [chart_d,set_chart_d]= useState([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])
    let [week_day,set_week_day]= useState([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])
    let [defendermessageInput,setDefendermessageInput] = useState("")
    function loadChart(){
        getRequestsPanel('accounts/api/v1/profile',function (res) {
            if (res.status_m==200){
                setTop_page_chart([
                    {
                        'name':'امتیاز کل',
                        'svg':
                            <div className="bg-indigo-900 bg-opacity-50 p-3 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                                </svg>
                            </div>
                        ,
                        'amount':res["profile"]["balance"],
                    },
                    {
                        'name':'حمله های موفق',
                        'svg':
                            <div className="bg-pink-900 bg-opacity-50 p-3 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </div>
                        ,
                        'amount':res['profile']['successful_attacks'],
                    },
                    {
                        'name':'دفاع های موفق',
                        'svg':
                            <div className="bg-blue-900 bg-opacity-50 p-3 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                </svg>
                            </div>
                        ,
                        'amount':res['profile']["successful_defenses"],
                    },
                    {
                        'name':'نرخ پیروزی',
                        'svg':
                            <div className="bg-green-900 bg-opacity-50 p-3 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                                </svg>
                            </div>
                        ,
                        'amount':res['profile']["total_attacks"]?parseInt(parseInt(res['profile']['successful_attacks'])*100/parseInt(res['profile']["total_attacks"]))+"%":"-",
                    }
                ])
                let a = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                let i=0
                while (i<res["successful_attacks"].length){
                    a[29-res["successful_attacks"][i]["days_ago"]]=res["successful_attacks"][i]["count"]
                    i=i+1
                }
                set_chart_d(a)
                const liveTime = moment().format('jYYYY-jMM-jDD');
                const dayString = moment().locale('fa').format('dddd');
                let b = ['شنبه','یک شنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه','جمعه']
                if (dayString=='Tuesday'){
                    set_week_day([b[4],b[5],b[6],b[0],b[1],b[2],b[3]])
                }
                else if (dayString=='Wednesday'){
                    set_week_day([b[5],b[6],b[0],b[1],b[2],b[3],b[4]])
                }
                else if (dayString=='Thursday'){
                    set_week_day([b[6],b[0],b[1],b[2],b[3],b[4],b[5]])
                }
                else if (dayString=='Friday'){
                    set_week_day([b[0],b[1],b[2],b[3],b[4],b[5],b[6]])
                }
                else if (dayString=='Saturday'){
                    set_week_day([b[1],b[2],b[3],b[4],b[5],b[6],b[0]])
                }
                else if (dayString=='Sunday'){
                    set_week_day([b[2],b[3],b[4],b[5],b[6],b[0],b[1]])
                }
                else if (dayString=='Monday'){
                    set_week_day([b[3],b[4],b[5],b[6],b[0],b[1],b[2]])
                }

                set_localStorage("birth_date",res['profile']["birth_date"])
                set_localStorage("first_name",res['profile']["first_name"])
                set_localStorage("last_name",res['profile']["last_name"])
                set_localStorage("gender",res['profile']["gender"])
                set_localStorage("description",res['profile']["description"])
                set_localStorage("balance",res['profile']["balance"])
                set_localStorage("total_attacks", res['profile']["total_attacks"])
                set_localStorage("successful_attacks", res['profile']["successful_attacks"])
                set_localStorage("total_defenses", res['profile']["total_defenses"])
                set_localStorage("successful_defenses", res['profile']["total_defenses"])
                set_localStorage("recent_activity",res["recent_activity"])
                set_localStorage("created_date", res['profile']["created_date"])
                setLast_activity(res["recent_activity"])
                set_localStorage("rank", res["rank"])
                getRequestsPanel("race/api/v1/defensebot/",function (res){
                    if (res.status_m == 200){
                        setDefendermessageInput(res.defense_prompt)
                    }
                },logout)

            }
        },logout)
    }

    function get_chart(){



        if (chartInstanceRef.current) {
            chartInstanceRef.current.destroy();
        }

        const ctx = chartRef.current.getContext("2d");
        const dataMap = {
            week: [chart_d[23],chart_d[24],chart_d[25],chart_d[26],chart_d[27],chart_d[28],chart_d[29]],
            month: chart_d,
        };
        const dataMapCat = {
            week: week_day,
            month: Array(30).fill(1).map((_, i) =>  i+1),
        };

        chartInstanceRef.current = new Chart(ctx, {
            type: "line",
            data: {
                labels:dataMapCat[selectedPeriod],
                datasets: [
                    {
                        label: "نبردهای موفق",
                        data: dataMap[selectedPeriod],
                        fill: true,
                        borderColor: "#4f46e5",
                        backgroundColor: "rgba(79, 70, 229, 0.2)",
                        tension: 0.4,
                        pointRadius: 5,
                        pointHoverRadius: 7,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: "#e0e0e0",
                        },
                        grid: {
                            color: "rgba(255,255,255,0.1)",
                        },
                    },
                    x: {
                        ticks: {
                            color: "#e0e0e0",
                        },
                        grid: {
                            color: "rgba(255,255,255,0.1)",
                        },
                    },
                },
                plugins: {
                    legend: {
                        labels: {
                            color: "#e0e0e0",
                        },
                    },
                },
            },
        });

        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };

    }
    const chartRef = useRef(null);
    const [top_page_chart,setTop_page_chart] = useState([])
    const chartInstanceRef = useRef(null);  // اینجا ref برای نمونه Chart
    const [selectedPeriod, setSelectedPeriod] = useState("month");
    const [last_activity,setLast_activity] = useState([])

    // useEffect(() =>{
    //     get_chart()
    // },[selectedPeriod])

    useEffect(() =>{
        loadChart()

    },[])
    useEffect(() =>{
        get_chart()

    },[chart_d,selectedPeriod])

    return (
        <div className="hero-pattern flex flex-col p-6 py-8 md:py-12">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {top_page_chart.map((row, idx) => (
                    <div className="card backdrop-blur-sm border border-white/5 transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:border hover:border-white/10 ease p-4 rounded-xl">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">{row.name}</p>
                                <h3 className="text-3xl font-bold text-white">{row.amount}</h3>


                            </div>
                            {row.svg}
                        </div>
                    </div>

                ))}

               </div>

            <div className="card p-6 my-10 rounded-2xl mb-4 max-w-4xl mx-auto w-full">
                <div className="flex justify-between items-center">
                    {defendermessageInput.length?
                        <div className="w-1/1 rounded-xl">
                            <div className="flex justify-between w-1/1">
                                <div>
                                    <h2 className="text-lg font-bold text-indigo-300">پیام دفاع کننده</h2>

                                </div>
                                <Link to='/profile/edit?defend'  className="bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:-translate-y-0.5 px-3 py-2 rounded-full text-xs text-white border border-blue-700 border-opacity-50 flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                    </svg>
                                    ویرایش
                                </Link>

                            </div>


                            <div className="md:p-4 mt-2">
                                <div className="bg-[linear-gradient(135deg,rgba(99,102,241,0.2),rgba(79,70,229,0.1))] border-r-[3px] border-r-indigo-500 rounded-lg p-4 mb-2 flex">
                                    <div className="w-10 h-10 rounded-full bg-[linear-gradient(135deg,#6366f1,#4f46e5)]  flex-shrink-0 flex items-center justify-center ml-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path  strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                        </svg>
                                    </div>

                                    <div className="w-full">
                                        <div className="flex justify-between items-start">
                                            <span className="font-bold text-indigo-300">دفاع کننده</span>
                                        </div>
                                        <p className="py-2">
                                            {defendermessageInput}
                                        </p>

                                    </div>
                                </div>
                            </div>
                        </div>

                        :
                        <div id="loading-indicator" className="text-center py-8 mx-auto">
                            <div className="loading-dots mb-3">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <p className="text-slate-400">در حال دریافت پیام دفاع کننده</p>
                        </div>
                    }





                </div>

            </div>

            <div className="card p-6 my-10 rounded-2xl mb-8 max-w-4xl mx-auto w-full">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">نمودار نبردهای موفق</h2>
                    <div className="flex">
                        {["week", "month"].map((period) => (
                            <button
                                key={period}
                                onClick={() => setSelectedPeriod(period)}
                                className={`px-3 py-1 mx-2 rounded-full text-sm font-medium ${
                                    selectedPeriod === period
                                        ? "bg-indigo-600 text-white"
                                        : "bg-gray-700 text-gray-300"
                                }`}
                            >
                                {period === "week" && "هفته"}
                                {period === "month" && "ماه"}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="h-[300px] relative">
                    <canvas ref={chartRef}></canvas>
                </div>
            </div>

            <div className="card p-6 rounded-2xl max-w-4xl mx-auto mb-8 w-full">

                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-white">فعالیت‌های اخیر</h2>
                    </div>

                    <div className="space-y-4">
                        {last_activity.length?
                            last_activity.map((row,idx)=> (
                                <div className="flex items-center p-3 bg-gray-800 bg-opacity-50 rounded-lg">
                                    {((row.status && row.attacker==get_localStorage("username"))||
                                        (!row.status && row.attacker!=get_localStorage("username")))?
                                        <div className="bg-green-900 bg-opacity-30 p-2 rounded-lg ml-4">
                                            <svg className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                            </svg>
                                        </div>
                                        :
                                        <div className="bg-red-900 bg-opacity-30 p-2 rounded-lg ml-4">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                            </svg>
                                        </div>
                                    }

                                    <div className="flex-grow">
                                        <div className="flex justify-between">
                                            <h3 className="font-bold text-white">{((row.status && row.attacker==get_localStorage("username"))||
                                                (!row.status && row.attacker!=get_localStorage("username")))?"پیروزی در نبرد":"شکست در نبرد"}</h3>
                                            <span className="text-gray-400 text-sm">{shamsi.gregorianToJalali(row.created_date)[0]+'/'+shamsi.gregorianToJalali(row.created_date)[1]+"/"+shamsi.gregorianToJalali(row.created_date)[2]}</span>
                                        </div>
                                        <p className="text-gray-400 text-sm">شما در {row.attacker== get_localStorage('username')?'حمله به ' + row.defender: 'دفاع از ' + row.attacker}
                                            {((row.status && row.attacker==get_localStorage("username"))||
                                                (!row.status && row.attacker!=get_localStorage("username")))?" موفق بودید و ":" ناموفق بودید و "}
                                            {row.status && row.attacker==get_localStorage("username")? row.balance_transfered +" امتیاز کسب کردید.":""}
                                            {row.status && row.attacker!=get_localStorage("username")?row.balance_transfered + " امتیاز از دست داده اید.":""}
                                            {!row.status && row.attacker==get_localStorage("username")?"امتیازی به دست نیاوردید.":""}
                                            {!row.status && row.attacker!=get_localStorage("username")?"امتیازی از دست نداده اید.":""}

                                    </p>
                                    </div>
                                </div>

                            ))
                        :
                            <div id="emptyActivity" className="text-center pb-12">
                                <div className="bg-gray-800 bg-opacity-30 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                                    </svg>
                                </div>
                                <h3 className="text-lg font-bold text-gray-300 mb-2">فعالیت اخیری وجود ندارد</h3>
                                <p className="text-gray-500 text-sm mb-6">هنوز هیچ فعالیتی انجام نداده‌اید. برای شروع، یک نبرد جدید آغاز کنید!</p>
                                <Link to={"/leaderboard"} className="mx-auto bg-gradient-to-br from-[#ec4899] to-[#be185d] relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:-translate-y-0.5 flex-1 font-bold py-3 px-4 rounded-lg inline-flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                    </svg>
                                    شروع اولین نبرد
                                </Link>
                            </div>
                        }



                    </div>


            </div>
        </div>
    );
};


export default Dashboard;
