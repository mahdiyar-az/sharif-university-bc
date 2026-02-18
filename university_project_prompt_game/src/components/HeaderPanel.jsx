import {Link, useLocation, useNavigate} from "react-router-dom";
import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import {useEffect, useState} from "react";
import {useAuth} from "./AuthContext.jsx";
import {toast} from "react-toastify";
import {get_localStorage} from "./utility.js";


function HeaderPanel() {
    const { logout, isLoggedIn } = useAuth();
    const navigate = useNavigate();

    const navigation = [
        { name: 'داشبورد', href: '/dashboard', en_name:'dashboard' },
        { name: 'نفرات', href: '/leaderboard', en_name: 'leaderboard' },
        { name: 'نفرات نزدیک', href: '/nearby_people', en_name: 'me' },
    ]
    const location = useLocation();
    const [pageName, setPageName] = useState("");
    const handleLogout = () => {
        toast.success('خروج موفقیت آمیز بود')
        navigate("/login", { replace: true });
        setTimeout(logout,100)
    };

    useEffect(() => {
        // گرفتن آخرین بخش مسیر به‌عنوان نام صفحه
        const name = location.pathname.split("/").filter(Boolean).pop() || "home";
        setPageName(name);
    }, [location.pathname]);
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [anchorE2, setAnchorE2] = React.useState(null);

    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };


    const open2 = Boolean(anchorE2);
    const handleClick2 = (event) => {
        setAnchorE2(event.currentTarget);
    };
    const handleClose2 = () => {
        setAnchorE2(null);
    };
    return (
        <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    <div className="hidden md:flex gap-4 mr-6">
                        {navigation.map((item) => (
                            <Link to={item.href} className={`font-medium px-3 ${pageName==item.en_name?'text-white border-b-2 border-indigo-500':'text-slate-300 hover:text-white transition'} pb-1`}>{item.name}</Link>
                        ))}
                    </div>

                    <div className="md:hidden text-white">
                        <Button
                            id="basic-button"
                            aria-controls={open ? 'basic-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClick}
                            className="md:hidden text-white"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none"
                                 viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                      d="M4 6h16M4 12h16M4 18h16"/>
                            </svg>
                        </Button>
                        <Menu
                            id="basic-menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            classes="ffffffff"
                            MenuListProps={{
                                'aria-labelledby': 'basic-button',
                            }}
                        >
                            {navigation.map((item) => (
                                <MenuItem><Link to={item.href} style={{fontFamily:'ir'}}>{item.name}</Link></MenuItem>
                            ))}

                        </Menu>
                    </div>


                    <div className="text-white">
                            <Button
                                id="basic-button"
                                aria-controls={open2 ? 'basic-menu' : undefined}
                                aria-haspopup="true"
                                aria-expanded={open2 ? 'true' : undefined}
                                onClick={handleClick2}
                                className="text-white"
                            >
                                <span className="text-white" style={{fontFamily:"ir",textTransform:"none"}}>
                                                                   {get_localStorage("username")}

                                </span>

                                <i className="icon-chevron-small-down text-white"></i>
                            </Button>
                            <Menu
                                id="basic-menu"
                                anchorEl={anchorE2}
                                open={open2}
                                onClose={handleClose2}
                                classes="ffffffff"
                                MenuListProps={{
                                    'aria-labelledby': 'basic-button',
                                }}
                            >

                                <MenuItem><Link to="/profile?user=me" style={{fontFamily:'ir'}}>پروفایل</Link></MenuItem>
                                <MenuItem><button onClick={handleLogout} style={{fontFamily:'ir'}}>خروج</button></MenuItem>


                            </Menu>
                        </div>



                </div>
            </div>
        </nav>
    );
}


export default HeaderPanel;

// history.location.pathname
