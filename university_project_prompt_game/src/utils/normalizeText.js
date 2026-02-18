export const trimify = (text) => {
    if (text.length == 0) {
        return text
    } else {
        return text.trim()
    }
};

export const toEnglish = (number) => {
    if (number == undefined || number == null) {
        return ''
    }
    let numberPersian = number.toString();
    let enNum = "";
    for (let i = 0; i < numberPersian.length; i++) {
        let char = numberPersian[i];
        switch (char) {
            case "۱":
                enNum += "1";
                break;
            case "۲":
                enNum += "2";
                break;
            case "۳":
                enNum += "3";
                break;
            case "۴" || "٤":
                enNum += "4";
                break;
            case "۵" || "٥":
                enNum += "5";
                break;
            case "۶" || "٦":
                enNum += "6";
                break;
            case "۷":
                enNum += "7";
                break;
            case "۸":
                enNum += "8";
                break;
            case "۹":
                enNum += "9";
                break;
            case "۰":
                enNum += "0";
                break;
            default:
                enNum += char;
        }
    }
    return enNum;
}