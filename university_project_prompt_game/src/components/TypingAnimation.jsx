import React, { useEffect, useState } from 'react';

const TypingAnimation = () => {
    const text = "حممله کن، دفاع کن، برنده شو.";
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedText((prev) => prev + text[index]);
            index += 1;
            if (index == text.length-1) {
                clearInterval(interval);
            }
        }, 100); // هر 100 میلی‌ثانیه یک حرف نمایش داده می‌شود

        return () => clearInterval(interval); // برای تمیز کردن تایمر وقتی کامپوننت از بین می‌رود
    }, []);

    return (
        <div className="flex justify-center items-center mb-7 min-w-[320px]">
            <h1 className="text-4xl font-bold">
                <span className="text-sky-800">{displayedText}</span>
                <span className="animate-blink text-white">|</span>
            </h1>
        </div>
    );
}

export default TypingAnimation;
