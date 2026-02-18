import Attack from "../components/Attack.jsx";
import {useEffect, useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {toast} from "react-toastify";
import {get_localStorage} from "../components/utility.js";

function Defend(){
    const navigate = useNavigate();
    const [name, setName] = useState(get_localStorage("username"));




    return (
        <div className="min-h-10/13 hero-pattern">
            <div className="flex flex-col ">

                <Attack mode="defend" name={name} username={name}  />



            </div>
        </div>
    );
}

export default Defend