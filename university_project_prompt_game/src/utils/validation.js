import { toast } from "react-toastify";

export const checkUsername = (username) => {
    const usernameRegex = /^[a-zA-Z0-9]{7}[a-zA-Z0-9]+$/;
    if (username.length === 0){
        toast.error("نام کاربری خالی می باشد.");
        return false
    }
    if (username.length < 8){
        toast.error("نام کاربری باید حداقل ۸ حرف باشد.");
        return false
    }
    if (!usernameRegex.test(username)){
        toast.error("نام کاربری شامل اعداد و حروف انگلییسی می تواند باشد.")
        return false
    }
    return true
};

export const checkMobile = (mobile) => {
    const mobileRegex = /^09[0-9]{9}$/;
    if (mobile.length === 0){
        toast.error("شماره موبایل خالی می باشد.");
        return false
    }
    if (mobile.length !== 11){
        toast.error("شماره موبایل باید ۱۱ حرف باشد.");
        return false
    }
    if (!mobileRegex.test(mobile)){
        toast.error("شماره همراه درست وارد نشده است.")
        return false
    }
    return true
};
export const checkOtp = (otp) => {
    const otpRegex = /^[0-9]{6}$/;
    if (otp.length === 0){
        toast.error("کد خالی می باشد.");
        return false
    }
    if (otp.length !== 6){
        toast.error("کد باید 6 حرف باشد.");
        return false
    }
    if (!otpRegex.test(otp)){
        toast.error("کد درست وارد نشده است.")
        return false
    }
    return true
};

export const checkPassword = (password) => {
    console.log(password.length)
    const regexpass1=/[0-9]{1}/;
    const regexpass2=/[a-z]{1}/;
    const regexpass3=/[A-Z]{1}/;
    if (password.length === 0){
        toast.error("رمز عبور خالی می باشد.");
        return false
    }
    if (password.length < 8){
        toast.error("رمز عبور باید حداقل ۸ حرف باشد.");
        return false
    }
    if (!regexpass1.test(password)){
        toast.error("رمز باید شامل اعداد باشد.")
        return false
    }
    if (!regexpass2.test(password)){
        toast.error("رمز باید شامل حروف کوچک انگلیسی باشد.")
        return false
    }
    if (!regexpass3.test(password)){
        toast.error("رمز باید شامل حروف بزرگ انگلیسی باشد.")
        return false
    }

    return true
};