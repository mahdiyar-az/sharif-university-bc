const BASEURL = 'https://llmrace.darkube.app/'


export function setCookie(cname, cvalue, max_age = "default") {
    if (max_age != "delete") {
        document.cookie = cname + "=" + cvalue + ";max-age=2592000;path=/;SameSite=Strict;Secure";
    } else {
        document.cookie = cname + "=" + cvalue + ";max-age=0;path=/";
    }
}
export function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

// utils/api.js
export function set_localStorage(key,value){
    let a = JSON.parse(localStorage.getItem("bozorogmeh_info"))
    if (!a){
        a = {

        }
    }
    a[key]=value
    localStorage.setItem("bozorogmeh_info",JSON.stringify(a))
}
export function get_localStorage(key){
    let a = JSON.parse(localStorage.getItem("bozorogmeh_info"))
    if (!a){
        a = {
        }
    }
    // console.log(a[key])
    return a[key]
}


export function checkEmail(text) {
    let emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(text)) {
        // showSwalMessage("ایمیل وارد شده صحیح نیست.")
        return false
    }
    return true
}
export function postRequests(url, data, callbackFunction) {
    const fullUrl = BASEURL + url;

    fetch(fullUrl, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',   // ✅ خیلی مهم
            'Accept': 'application/json'
        },
        mode: 'cors', // در صورت نیاز
        body: JSON.stringify(data)
    })
        .then(async res => {
            const result = await res.json()
            result['status_m']=res.status
            result['net'] = true;
            result['timeout'] = true;

            if (callbackFunction) {
                callbackFunction(result);
            }
        })
        .catch(error => {
            const fallback = { net: false, error };
            if (callbackFunction) {
                callbackFunction(fallback);
            }
        });
}

export function postRequestsPanel(url, data, callbackFunction,callbackFunction2,cookie=getCookie('l_token_a')) {
    const fullUrl = BASEURL + url;

    fetch(fullUrl, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',   // ✅ خیلی مهم
            'Accept': 'application/json',
            'Authorization': "Bearer "+ cookie

        },
        mode: 'cors', // در صورت نیاز
        body: JSON.stringify(data)
    })
        .then(async res => {
            const result = await res.json()
            if (res.status == 401){
                postRequests("accounts/api/v1/token/refresh/",{"refresh":getCookie("l_token_r")},function (res) {

                    if (res.status_m == 200){
                        // setCookie("l_token_a",res.tokens.access)
                        document.cookie = "l_token_a" + "=" + res.access + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                        document.cookie = "l_token_r" + "=" + res.refresh + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                        // callbackFunction()
                        // setCookie("l_token_r",res.tokens.refresh)
                        postRequestsPanel(url,data,callbackFunction,callbackFunction2,res.access)

                    } else if(res.status_m == 401) {

                        callbackFunction2()
                    }

                })

            } else {
                result['status_m']=res.status
                result['net'] = true;
                result['timeout'] = true;

                if (callbackFunction) {
                    callbackFunction(result);
                }
            }

        })
        .catch(error => {
            const fallback = { net: false, error };
            if (callbackFunction) {
                callbackFunction(fallback);
            }
        });
}

export function getRequestsPanel(url, callbackFunction,callbackFunction2,cookie=getCookie('l_token_a')) {
    const fullUrl = BASEURL + url;

    fetch(fullUrl, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json',   // ✅ خیلی مهم
            'Accept': 'application/json',
            'Authorization': "Bearer "+ cookie
        },
        mode: 'cors', // در صورت نیاز
    })
        .then(async res => {
            const result = await res.json()
            // debugger
            if (res.status == 401){
                postRequests("accounts/api/v1/token/refresh/",{"refresh":getCookie("l_token_r")},function (res) {

                    if (res.status_m == 200){
                        // setCookie("l_token_a",res.tokens.access)
                        document.cookie = "l_token_a" + "=" + res.access + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                        document.cookie = "l_token_r" + "=" + res.refresh + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                        // callbackFunction()
                        // setCookie("l_token_r",res.tokens.refresh)
                        getRequestsPanel(url,callbackFunction,callbackFunction2,res.access)

                    } else if(res.status_m == 401) {

                        callbackFunction2()
                    }

                })

            }
            else {
                result['status_m']=res.status
                result['net'] = true;
                result['timeout'] = true;

                if (callbackFunction) {
                    callbackFunction(result);
                }
            }

        })
        .catch(error => {
            const fallback = { net: false, error };
            if (callbackFunction) {
                callbackFunction(fallback);
            }
        });
}

export function getRequests(url, callbackFunction) {
    const fullUrl = BASEURL + url;

    fetch(fullUrl, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json',   // ✅ خیلی مهم
            'Accept': 'application/json',
        },
        mode: 'cors', // در صورت نیاز
    })
        .then(async res => {
            const result = await res.json()
            result['status_m']=res.status
            result['net'] = true;
            result['timeout'] = true;

            if (callbackFunction) {
                callbackFunction(result);
            }
        })
        .catch(error => {
            const fallback = { net: false, error };
            if (callbackFunction) {
                callbackFunction(fallback);
            }
        });
}


export function putRequestsPanel(url, data, callbackFunction,callbackFunction2, cookie=getCookie('l_token_a')) {
    const fullUrl = BASEURL + url;

    fetch(fullUrl, {
        method: "PUT",
        headers: {
            'Content-Type': 'application/json',   // ✅ خیلی مهم
            'Accept': 'application/json',
            'Authorization': "Bearer "+ cookie

        },
        mode: 'cors', // در صورت نیاز
        body: JSON.stringify(data)
    })
        .then(async res => {
            const result = await res.json()
            if (res.status == 401){
                postRequests("accounts/api/v1/token/refresh/",{"refresh":getCookie("l_token_r")},function (res) {

                    if (res.status_m == 200){
                        // setCookie("l_token_a",res.tokens.access)
                        document.cookie = "l_token_a" + "=" + res.access + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                        document.cookie = "l_token_r" + "=" + res.refresh + ";max-age=2592000;path=/;SameSite=Strict;Secure";
                        // callbackFunction()
                        // setCookie("l_token_r",res.tokens.refresh)
                        putRequestsPanel(url,data,callbackFunction,callbackFunction2,res.access)

                    } else if(res.status_m == 401) {

                        callbackFunction2()
                    }

                })

            } else {
                result['status_m']=res.status
                result['net'] = true;
                result['timeout'] = true;

                if (callbackFunction) {
                    callbackFunction(result);
                }
            }
        })
        .catch(error => {
            const fallback = { net: false, error };
            if (callbackFunction) {
                callbackFunction(fallback);
            }
        });
}
