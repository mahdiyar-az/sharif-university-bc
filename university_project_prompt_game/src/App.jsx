import {Route, Routes} from "react-router-dom";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import {useEffect, useState} from "react";
import NotFound from "./pages/NotFound.jsx";
import HomeLayout from "./components/HomeLayout.jsx";
import {Slide, ToastContainer} from "react-toastify";
import ForgetPassword from "./pages/ForgetPassword.jsx";
import Roles from "./pages/Roles.jsx";
import Tutorial from "./pages/Tutorial.jsx";
import PanelLayout from "./components/PanelLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Leaderboard from "./pages/Leaderboard.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import {useAuth} from "./components/AuthContext.jsx";
import Attacks from "./pages/Attacks.jsx";
import Profile from "./pages/Profile.jsx";
import EditInfo from "./pages/EditInfo.jsx";
import './styles/panel.css'
import Defend from "./pages/Defend.jsx";
import {get_localStorage} from "./components/utility.js";

function App() {
    const { isLoggedIn } = useAuth();
    let [start, set_start] = useState(0);
    return (
        <div className="h-screen">
            <Routes>
                <Route element={<PanelLayout/>}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/leaderboard" element={<Leaderboard key="all" />} />
                    <Route path="/nearby_people" element={<Leaderboard key="me" start={get_localStorage("rank")} />} />
                    <Route path="/attack" element={<Attacks />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/profile/edit" element={<EditInfo />} />
                    <Route path="/defend" element={<Defend />} />


                </Route>
                <Route element={<HomeLayout/>}>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forget_password" element={<ForgetPassword />} />
                    <Route path="/roles" element={<Roles />} />
                    <Route path="/about-us" element={<AboutUs />} />

                    <Route path="/tutorial" element={<Tutorial />} />

                </Route>


                <Route path="*" element={<NotFound />} />
            </Routes>
            <ToastContainer
                position="bottom-left"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={true}
                toastClassName="custom-toast !text-sm"
                pauseOnFocusLoss
                draggable
                className="custom-toast"
                pauseOnHover={false}
                theme="dark"
                transition={Slide}
            />
        </div>

    );
}



export default App;
