import {Link, useLocation} from "react-router-dom";
import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import {useEffect, useState} from "react";
import {useAuth} from "./AuthContext.jsx";


function HeaderSite() {
    const { logout, isLoggedIn } = useAuth();

    function Dropdown_menu({isLoggedIn}){
        if (!isLoggedIn) {
            return <>
                <MenuItem className={`${isLoggedIn ? 'hidden' : ''}`}><Link to='/login' style={{fontFamily:'ir'}}>ورود</Link></MenuItem>
                <MenuItem className={`${isLoggedIn ? 'hidden' : ''}`}><Link to='/register' style={{fontFamily:'ir'}}>ثبت نام</Link></MenuItem>

            </>
        } else {
            return <>
                <MenuItem className={`${!isLoggedIn ? 'hidden' : ''}`}><Link to='/dashboard' style={{fontFamily:'ir'}}>ورود به پنل</Link></MenuItem>
                <MenuItem className={`${!isLoggedIn ? 'hidden' : ''}`}><button onClick={logout} style={{fontFamily:'ir'}}>خروج</button></MenuItem>

            </>
        }
    }
    const location = useLocation();
    const [pageName, setPageName] = useState("");

    useEffect(() => {
        // گرفتن آخرین بخش مسیر به‌عنوان نام صفحه
        const name = location.pathname.split("/").filter(Boolean).pop() || "home";
        setPageName(name);
    }, [location.pathname]);
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    return (
        <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    {/* سمت راست */}
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-2xl font-bold gradient-text">پرامپت‌مستر</a>
                        <div className="hidden md:flex gap-4 mr-6">
                            <Link to="/" className={`font-medium ${pageName=='home'?'text-white border-b-2 border-indigo-500':'text-slate-300 hover:text-white transition'} pb-1`}>صفحه اصلی</Link>
                            <Link className={`font-medium ${pageName=='about-us'?'text-white border-b-2 border-indigo-500':'text-slate-300 hover:text-white transition'} pb-1`} to="/about-us">درباره ما</Link>
                        </div>
                    </div>

                    {/* سمت چپ */}
                    <div className="flex items-center gap-4">
                        {isLoggedIn ? (
                            <>
                                <Link to="/dashboard" className="hidden md:block btn-primary py-2 px-4 rounded-lg text-white ">ورود به داشبورد</Link>
                                <button onClick={logout} className="hidden md:block text-slate-300 hover:text-white transition ">خروج</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="hidden md:block text-slate-300 hover:text-white transition">ورود</Link>
                                <Link to="/register" className="hidden md:block btn-primary py-2 px-4 rounded-lg text-white">ثبت نام</Link>
                            </>
                        )}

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
                                <MenuItem><Link to='/' style={{fontFamily:'ir'}}>صفحه اصلی</Link></MenuItem>
                                <MenuItem><Link to='/about-us' style={{fontFamily:'ir'}}>درباره ما</Link></MenuItem>
                                <Dropdown_menu isLoggedIn={isLoggedIn}></Dropdown_menu>
                            </Menu>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}


export default HeaderSite;
