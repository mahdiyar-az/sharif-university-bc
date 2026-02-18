import {Link} from "react-router-dom";
import {useEffect, useRef, useState} from "react";
import {get} from "flowbite-react/helpers/get";
import {get_localStorage, getRequestsPanel} from "../components/utility.js";
import {useAuth} from "../components/AuthContext.jsx";

const ITEMS_PER_LOAD = 10;
let j = 0
function Leaderboard({ start=0 }) {
    const { logout, isLoggedIn,refresh_token } = useAuth();

    function loadFirstData(){
        if (start ==0){
            getRequestsPanel(`race/api/v1/scoreboard/?page=${(start/ITEMS_PER_LOAD)+1}&page_size=${ITEMS_PER_LOAD}`,function (res) {
                set_is_nearby(true)
                setLength_user(res.count)
                setUsers(res.results)
                setFirstVisibleRank(0)
                setLastVisibleRank(res.count<ITEMS_PER_LOAD?res.count:ITEMS_PER_LOAD)
                set_floading(false)
                set_loading(false)
                set_rank(res.ranks)
            },logout)
        } else {
            getRequestsPanel(`race/api/v1/nearby_players/`,function (res) {
                set_is_nearby(false)

                setLength_user(res.total_nearby)
                setUsers(res.near_by_players)
                setFirstVisibleRank(0)
                setLastVisibleRank(res.total_nearby<ITEMS_PER_LOAD?res.total_nearby:ITEMS_PER_LOAD)
                set_floading(false)
                set_loading(false)
                // set_rank(res.ranks)

                // setTimeout(()=>{
                //     const { scrollHeight, clientHeight } = usersListRef.current;
                //     if (start >0){
                //         usersListRef.current.scrollTo({
                //             top: (scrollHeight-clientHeight)*(start%ITEMS_PER_LOAD)/ITEMS_PER_LOAD,
                //             behavior: 'smooth'
                //         });
                //     }
                //
                //     setTimeout(()=>{
                //         set_loading(false)
                //     },100)
                // },100)
            },logout)



        }




    }
    function get_data_top() {
        getRequestsPanel(`race/api/v1/scoreboard/?page=${(firstVisibleRank/ITEMS_PER_LOAD)+1}&page_size=${ITEMS_PER_LOAD}`,function (res) {
            // setLength_user(res.count)
            setUsers(...res.results,...prev)
            setFirstVisibleRank(firstVisibleRank-ITEMS_PER_LOAD)
            set_loading_top(false)

        },logout)




    }
    function get_data_bottom() {
        // alert(22)
        getRequestsPanel(`race/api/v1/scoreboard/?page=${(lastVisibleRank/ITEMS_PER_LOAD)+1}&page_size=${ITEMS_PER_LOAD}`,function (res) {
            // setLength_user(res.count)
            setUsers(prev => [...prev,...res.results])
            setLastVisibleRank(lastVisibleRank+ITEMS_PER_LOAD)
            set_loading_bottom(false)
            set_rank(res.ranks)

        },logout)

    }
    let [is_nearby,set_is_nearby] = useState(false)
    let [length_user,setLength_user] = useState()
    let [firstVisibleRank,setFirstVisibleRank] = useState(0);
    let [lastVisibleRank,setLastVisibleRank] = useState(0);
    let [loading_top, set_loading_top] = useState(false);
    let [loading_bottom, set_loading_bottom] = useState(false);
    let [loading, set_loading] = useState(true);
    let [floading, set_floading] = useState(true);
    let [rank, set_rank] = useState([]);

    const usersListRef = useRef(null);

    let [users,setUsers] = useState([]);

    useEffect(() => {
        loadFirstData()
    }, []);

    function scrollList(){
        // debugger
        const { scrollTop, scrollHeight, clientHeight } = usersListRef.current;

        if (scrollTop < 10 && !loading_top && !loading && firstVisibleRank > 0) {
            usersListRef.current.scrollTo({
                top: 20,
                behavior: 'smooth'
            });
            set_loading_top(true)
            setTimeout(get_data_top,200)
        }

        if (scrollTop + clientHeight >= scrollHeight - 50 && !loading_bottom && !loading && lastVisibleRank < length_user) {
            set_loading_bottom(true)
            get_data_bottom()
        }
    }
    function goTop(){
        usersListRef.current.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    function goBottom(){
        usersListRef.current.scrollTo({
            top: usersListRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
    return (
        <div className="hero-pattern md:py-12 py-8">

            <main className="container mx-auto px-4 py-8 relative z-10 my-auto">
                <div className="max-w-3xl my-auto mx-auto">
                    {floading ?
                        <div className="flex items-centert justify-center card rounded-xl  shadow-lg shadow-indigo-500/10 mb-8 overflow-x-auto" style={{minHeight:"60vh"}}>
                            <div id="loading-top " className='loading-top my-auto'>
                                <div className="loading-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <p className="text-xs mt-1">در حال بارگذاری کاربران ...</p>
                            </div>

                        </div>

                        :

                        <div className="card rounded-xl  shadow-lg shadow-indigo-500/10 mb-8 overflow-x-auto">

                            <div className="p-4 border-b border-slate-700 flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-bold">جدول امتیازات</h2>
                                    <p className="text-slate-400 text-sm">مجموع کاربران: <span id="total-users">{length_user}</span></p>
                                </div>
                            </div>

                            <div className="grid grid-cols-11 gap-2 p-4 border-b border-slate-700 text-slate-300 text-sm font-medium">
                                <div className="col-span-2 text-center">{is_nearby?'رتبه':'#'}</div>
                                <div className="col-span-5">کاربر</div>
                                <div className="col-span-2 text-center">امتیاز</div>
                                <div className="col-span-2 text-center">عملیات</div>

                            </div>

                            <div id="users-container" className="relative">
                                <div id="loading-top" className={loading_top?'loading-top':'loading-top hidden'}>
                                    <div className="loading-dots">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                    <p className="text-xs mt-1">در حال بارگذاری کاربران بیشتر...</p>
                                </div>

                                <div ref={usersListRef} className="h-96 overflow-y-auto custom-scrollbar" onScroll={scrollList}>
                                    {users.map((row, idx) => (
                                        <div className="transition-all duration-300 ease-in-out hover:bg-indigo-500/10 grid grid-cols-11 gap-2 p-4 border-b border-slate-700 items-center fade-in" id={'user_'+row.username} data-rank={row.rank}>
                                            <div className="col-span-2 flex justify-center">
                                                <div className="rank-badge bg-slate-700 text-white">{rank[row.balance] || idx+1}</div>
                                            </div>
                                            <div className="col-span-5 flex items-center">
                                                <div className="w-10 h-10 rounded-full overflow-hidden bg-[linear-gradient(135deg,_#6366f1,_#4f46e5)] flex items-center justify-center text-white font-bold border-2 border-[rgba(99,102,241,0.5) ml-3">
                                                    {row.display_name.toString()[0]}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-white">{row.display_name}</div>
                                                </div>

                                            </div>
                                            <div className="col-span-2 text-center">
                                                <span className="bg-[linear-gradient(135deg,rgba(99,102,241,0.2),rgba(79,70,229,0.1))] border border-[rgba(99,102,241,0.3)] rounded-full px-3 py-1 font-medium">{row.balance}</span>
                                            </div>
                                            <div className="col-span-2 flex justify-evenly items-center">
                                                {row.username==get_localStorage("username")?
                                                    <Link to={`/defend`} className="">⚔️</Link>

                                                    :
                                                    <Link to={`/attack?user=${row.username}`} className="">⚔️</Link>

                                                }
                                                <Link to={`/profile?user=${row.username}`} className=""> <i className="icon-user"></i> </Link>
                                            </div>

                                        </div>

                                    ))}


                                </div>

                                <div id="loading-bottom" className={loading_bottom?'loading-bottom':'loading-bottom hidden'}>
                                    <div className="loading-dots">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                    <p className="text-xs mt-1">در حال بارگذاری کاربران بیشتر...</p>
                                </div>
                            </div>

                            <div className="p-4 border-t border-slate-700 flex justify-between items-center">
                                <div className="text-sm text-slate-400">
                                    نمایش رتبه‌های <span id="first-rank">{firstVisibleRank}</span> تا <span id="last-rank">{lastVisibleRank}</span> از <span id="total-users-footer">{length_user}</span> کاربر
                                </div>
                                <div className="flex space-x-reverse">
                                    <button className="mx-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg p-2 text-sm" onClick={goTop}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
                                        </svg>
                                    </button>
                                    <button  className="mx-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg p-2 text-sm" onClick={goBottom}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>


                    }




                </div>
            </main>
        </div>
    )

}

export default Leaderboard;
