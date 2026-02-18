// components/PasswordInput.jsx
import React, { useState, forwardRef } from 'react';
import {toEnglish, trimify} from "../utils/normalizeText.js";

const PasswordInput = forwardRef(({ class_l, ...props }, ref,placeholder='رمز عبور خود را وارد کنید.') => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = (e) => {
        e.preventDefault();
        setShowPassword(!showPassword);
    };

    return (
        <div className="relative w-full">
            <input
                type={showPassword ? 'text' : 'password'}
                className={class_l}
                placeholder={placeholder}
                ref={ref}
                onChange={()=>{ref.current.value=toEnglish(trimify(ref.current.value))}}
                {...props}
            />
            <div className="absolute left-4 top-4 z-20 cursor-pointer">
                <i
                    className={`icon-eye${showPassword ? '-blocked' : ''} text-white`}
                    onClick={togglePasswordVisibility}
                ></i>
            </div>
        </div>
    );
});

export default PasswordInput;
