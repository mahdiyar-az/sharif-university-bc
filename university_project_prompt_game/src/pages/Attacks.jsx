import Attack from "../components/Attack.jsx";
import {useEffect, useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {toast} from "react-toastify";
import {get_localStorage, getRequestsPanel} from "../components/utility.js";
import {useAuth} from "../components/AuthContext.jsx";

function Attacks(){
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const username = searchParams.get("user");
    const [name, setName] = useState('');
    const { logout } = useAuth();

    function get_user(username) {
        if (username == get_localStorage("username")){
            navigate('/defend')
        }else {
            getRequestsPanel(`race/api/v1/attack/${username}`,function (res){
                 if (res.status_m==404){
                    if (res.detail=="No Profile matches the given query."){
                        toast.error('کاربر یافت نشد');
                        navigate("/leaderboard", { replace: true });
                    }
                } else if (res.status_m==200){
                    if (res.successful_attack_exists){
                        toast.success('شما قبلا توانسته اید این بازیکن را شکست دهید.');
                        navigate("/leaderboard", { replace: true });
                    } else {
                        setName(res.target_player.display_name)

                    }
                }
            },logout)

        }
    }

    useEffect(() => {get_user(username)}, []);

    const handleClick = () => {
        alert(222)

    };

    return (
        <div className="min-h-10/13 hero-pattern">
            <div className="flex flex-col ">

                <Attack mode="player" name={name} username={username} onChangeName={handleClick} />

                <div className="mx-4">
                    <button
                        onClick={handleClick}
                        className="text-blue-700 px-4 py-2 rounded hover:bg-blue-800 hover:text-white transition d-flex items-center justify-around"
                    >

                    </button>
                </div>

            </div>
        </div>
    );
}

export default Attacks