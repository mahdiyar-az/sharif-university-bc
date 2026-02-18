import { createContext, useContext, useState } from "react";
import {getCookie, postRequests, setCookie} from "./utility.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        // بررسی اولیه مثلاً از localStorage
        return !!(getCookie("l_token_a") && getCookie("l_token_a"));
    });

    const login = () => {
        setIsLoggedIn(true);
    };

    const refresh_token=(callbackFunction)=>{
        let j= {
            "refresh":getCookie("l_token_r")
        }
      postRequests("accounts/api/v1/token/refresh/",j,function (res) {
          console.log(res)
            if (res.status_m == 401){
                logout()
            } else if (res.status_m == 200){
                // setCookie("l_token_a",res.tokens.access)
                document.cookie = "l_token_a" + "=" + res.access + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                document.cookie = "l_token_r" + "=" + res.refresh + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                // callbackFunction()
                // setCookie("l_token_r",res.tokens.refresh)
                setTimeout(()=>{
                    callbackFunction()
                },300)
            }

      })
    };

    const logout = () => {
        setCookie('l_token_a','aa','delete')
        setCookie('l_token_r','rr','delete')

        setIsLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout,refresh_token }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
