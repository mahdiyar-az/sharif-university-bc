import Attack from "../components/Attack.jsx";
import {useState} from "react";
import {useNavigate} from "react-router-dom";

function Tutorial(){
    const [step, setStep] = useState(0); // 0: اول | 1: حمله به آلیس
    const navigate = useNavigate();
    const [name, setName] = useState("باب");
    const [username, setUsername] = useState("bob");
    const handleClick = () => {

        navigate("/register");

    };

    return (
        <div className="min-h-10/13 hero-pattern">
            <div className="flex flex-col ">

                <Attack mode="tutorial" name={name} username={username} onChangeName={handleClick} />



            </div>
        </div>
    );
}

export default Tutorial