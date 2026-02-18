
import {Navigate, Outlet, useNavigate} from 'react-router-dom';
import {useEffect, useState} from "react";
import {toast} from "react-toastify";
import HeaderPanel from "./HeaderPanel.jsx";
import FooterPanel from "./FooterPanel.jsx";
import {useAuth} from "./AuthContext.jsx";
import Blob from "./Blob.jsx";


function PanelLayout() {
    const navigate = useNavigate();
    const { logout, isLoggedIn } = useAuth();
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        if (!isLoggedIn) {
            toast.warning('نشست شما به اتمام رسیده است.')
            setTimeout(() => {
                logout()
                navigate("/login", { replace: true });
            }, 100);
        } else {
            setChecking(false); // اگر توکن هست، نیازی به انتظار نیست
        }
    }, [isLoggedIn, navigate]);





    return (
        <div className="h-screen">
            <HeaderPanel/>

            <main className="min-h-11/13" >
                <Blob></Blob>
                <Outlet />
            </main>

            <FooterPanel/>
        </div>
    );
}
export default PanelLayout