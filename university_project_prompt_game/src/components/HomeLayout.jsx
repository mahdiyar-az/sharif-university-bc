// MainLayout.js
import HeaderSite from './HeaderSite.jsx';
import { Outlet } from 'react-router-dom';
import FooterSite from "./FooterSite.jsx";

export default function HomeLayout() {
    return (
        <div className="h-screen">
            <HeaderSite />
            <Outlet />
            <FooterSite />
        </div>
    );
}
