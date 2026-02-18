function AboutUs() {
    const teamMembers = [
        {
            name: "دکتر صادق زاده",
            role: "بنیانگذار و مدیرعامل",
            description: "دکترای فلسفه از دانشگاه صنعتی شریف با بیش از ۵ سال تجربه در زمینه تدریس.",
            overlay: "علاقه‌مند به توسعه کاربردهای هوش مصنوعی در زندگی روزمره و دموکراتیزه کردن دسترسی به فناوری‌های پیشرفته.",
            color: "indigo",
        },
        {
            name: "محمد مهدی میرکمالی",
            role: "مدیر فنی",
            description: "کارشناسی  مهندسی کامپبوتر با تخصص در طراحی و توسعه سیستم‌های مبتنی بر هوش مصنوعی.",
            overlay: "مسئول طراحی و توسعه زیرساخت‌های فنی پرامپت‌مستر و سیستم ارزیابی خودکار پرامپت‌ها.",
            color: "purple",
        },
        {
            name: "علی‌رضا فرشی",
            role: "یک اند",
            description: "کارشناسی مهندسی کامپیوتر با تخصص در یادگیری عمیق و پردازش زبان طبیعی. ",
            overlay: "مسئول طراحی بک اند وب سایت و منطق برنامه.",
            color: "blue",
        },
        {
            name: "مهدیار احمدی زاده",
            role: "فرانت",
            description: "ارشناسی مهندسی کامپیوتر با تخصص در فرانت وبسایت.",
            overlay: "مسئول طراحی ظاهری کاربرپسند و مطابق با اصول طراحی.",
            color: "pink",
        },
    ];

    return (
        <main className="flex-grow">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-1"></div>


            <section className="py-16 relative">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <div className="md:w-1/2">
                                <h2 className="text-3xl font-bold mb-6">داستان <span className="gradient-text">پرامپت‌مستر</span></h2>
                                <p className="text-slate-300 mb-6 leading-relaxed text-justify">
                                    پرامپت‌مستر در سال ۱۴۰۴ توسط گروهی از متخصصان هوش مصنوعی و مهندسان نرم‌افزار با هدف ایجاد پلتفرمی برای آموزش و تمرین مهارت‌های پرامپت‌نویسی تأسیس شد. ما متوجه شدیم که با گسترش مدل‌های زبانی بزرگ، توانایی نوشتن پرامپت‌های مؤثر به یک مهارت کلیدی در دنیای فناوری تبدیل شده است.
                                </p>
                                <p className="text-slate-300 mb-6 leading-relaxed text-justify">
                                    ایده اصلی ما ایجاد محیطی رقابتی و آموزشی بود که در آن کاربران بتوانند در قالب چالش‌های حمله و دفاع، مهارت‌های خود را بهبود بخشند و از یکدیگر بیاموزند. امروز، پرامپت‌مستر به جامعه‌ای پویا با هزاران کاربر فعال تبدیل شده است.
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full overflow-hidden">
                                        <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTI0IDEwYzQuNDE4IDAgOC0xLjc5IDgtNHMtMy41ODItNC04LTQtOCAxLjc5LTggNCAzLjU4MiA0IDggNHoiIGZpbGw9IiM4YjVjZjYiLz48cGF0aCBkPSJNMzIgMTB2NGMwIDIuMjEtMy41ODIgNC04IDRzLTgtMS43OS04LTR2LTQiIHN0cm9rZT0iIzhiNWNmNiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTMyIDE4djRjMCAyLjIxLTMuNTgyIDQtOCA0cy04LTEuNzktOC00di00IiBzdHJva2U9IiM4YjVjZjYiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0zMiAyNnY0YzAgMi4yMS0zLjU4MiA0LTggNHMtOC0xLjc5LTgtNHYtNCIgc3Ryb2tlPSIjOGI1Y2Y2IiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMTYgMTBjLTQuNDE4IDAtOC0xLjc5LTgtNHMzLjU4Mi00IDgtNGM0LjQxOCAwIDggMS43OSA4IDRzLTMuNTgyIDQtOCA0eiIgZmlsbD0iIzYzNjZmMSIvPjxwYXRoIGQ9Ik04IDEwdjRjMCAyLjIxIDMuNTgyIDQgOCA0czgtMS43OSA4LTR2LTQiIHN0cm9rZT0iIzYzNjZmMSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTggMTh2NGMwIDIuMjEgMy41ODIgNCA4IDRzOC0xLjc5IDgtNHYtNCIgc3Ryb2tlPSIjNjM2NmYxIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNOCAyNnY0YzAgMi4yMSAzLjU4MiA0IDggNHM4LTEuNzkgOC00di00IiBzdHJva2U9IiM2MzY2ZjEiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0zMiAxMGM0LjQxOCAwIDgtMS43OSA4LTRzLTMuNTgyLTQtOC00Yy00LjQxOCAwLTggMS43OS04IDRzMy41ODIgNCA4IDR6IiBmaWxsPSIjNGYzOGNhIi8+PHBhdGggZD0iTTQwIDEwdjRjMCAyLjIxLTMuNTgyIDQtOCA0cy04LTEuNzktOC00di00IiBzdHJva2U9IiM0ZjM4Y2EiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik00MCAxOHY0YzAgMi4yMS0zLjU4MiA0LTggNHMtOC0xLjc5LTgtNHYtNCIgc3Ryb2tlPSIjNGYzOGNhIiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNNDAgMjZ2NGMwIDIuMjEtMy41ODIgNC04IDRzLTgtMS43OS04LTR2LTQiIHN0cm9rZT0iIzRmMzhjYSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+" alt="بنیانگذار" className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">دکتر صادق زاده</h4>
                                        <p className="text-sm text-slate-400">بنیانگذار و مدیرعامل</p>
                                    </div>
                                </div>
                            </div>
                            <div className="md:w-1/2">
                                <div className="relative">
                                    <svg className="w-full h-auto" viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="50" y="50" width="400" height="300" rx="20" fill="#1e293b" stroke="#4f46e5" stroke-width="2"></rect>

                                        <path d="M100,250 L150,200 L200,220 L250,150 L300,180 L350,120 L400,100" stroke="#8b5cf6" stroke-width="3" fill="none"></path>
                                        <circle cx="100" cy="250" r="5" fill="#6366f1"></circle>
                                        <circle cx="150" cy="200" r="5" fill="#6366f1"></circle>
                                        <circle cx="200" cy="220" r="5" fill="#6366f1"></circle>
                                        <circle cx="250" cy="150" r="5" fill="#6366f1"></circle>
                                        <circle cx="300" cy="180" r="5" fill="#6366f1"></circle>
                                        <circle cx="350" cy="120" r="5" fill="#6366f1"></circle>
                                        <circle cx="400" cy="100" r="5" fill="#6366f1"></circle>

                                        <line x1="100" y1="100" x2="100" y2="300" stroke="#334155" stroke-width="1" stroke-dasharray="5,5"></line>
                                        <line x1="200" y1="100" x2="200" y2="300" stroke="#334155" stroke-width="1" stroke-dasharray="5,5"></line>
                                        <line x1="300" y1="100" x2="300" y2="300" stroke="#334155" stroke-width="1" stroke-dasharray="5,5"></line>
                                        <line x1="400" y1="100" x2="400" y2="300" stroke="#334155" stroke-width="1" stroke-dasharray="5,5"></line>

                                        <line x1="100" y1="150" x2="400" y2="150" stroke="#334155" stroke-width="1" stroke-dasharray="5,5"></line>
                                        <line x1="100" y1="200" x2="400" y2="200" stroke="#334155" stroke-width="1" stroke-dasharray="5,5"></line>
                                        <line x1="100" y1="250" x2="400" y2="250" stroke="#334155" stroke-width="1" stroke-dasharray="5,5"></line>

                                        <circle cx="150" cy="320" r="10" fill="#4f46e5"></circle>
                                        <circle cx="180" cy="320" r="10" fill="#4f46e5"></circle>
                                        <circle cx="210" cy="320" r="10" fill="#4f46e5"></circle>
                                        <circle cx="240" cy="320" r="10" fill="#4f46e5"></circle>
                                        <circle cx="270" cy="320" r="10" fill="#4f46e5"></circle>
                                        <circle cx="300" cy="320" r="10" fill="#4f46e5"></circle>
                                        <circle cx="330" cy="320" r="10" fill="#4f46e5"></circle>
                                        <circle cx="360" cy="320" r="10" fill="#4f46e5"></circle>

                                        <rect x="120" y="80" width="30" height="20" rx="5" fill="#8b5cf6" opacity="0.7"></rect>
                                        <rect x="170" y="100" width="30" height="20" rx="5" fill="#8b5cf6" opacity="0.7"></rect>
                                        <rect x="220" y="70" width="30" height="20" rx="5" fill="#8b5cf6" opacity="0.7"></rect>
                                        <rect x="270" y="90" width="30" height="20" rx="5" fill="#8b5cf6" opacity="0.7"></rect>
                                        <rect x="320" y="60" width="30" height="20" rx="5" fill="#8b5cf6" opacity="0.7"></rect>
                                        <rect x="370" y="80" width="30" height="20" rx="5" fill="#8b5cf6" opacity="0.7"></rect>
                                    </svg>

                                    <div className="absolute top-10 right-10 card p-4 rounded-lg shadow-lg">
                                        <div className="flex items-center mb-2">
                                            <div className="w-8 h-8 rounded-full bg-indigo-600/20 flex items-center justify-center ml-3">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-medium">کاربران فعال</h4>
                                                <p className="text-xl font-bold text-indigo-400">۱۲,۵۰۰+</p>
                                            </div>
                                        </div>
                                    </div>


                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="mission" className="py-16 bg-slate-900/50">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold mb-6">مأموریت و <span className="gradient-text">چشم‌انداز</span> ما</h2>
                            <p className="text-slate-300 max-w-3xl mx-auto">
                                ما در پرامپت‌مستر به دنبال ایجاد جامعه‌ای پویا و فعال از متخصصان پرامپت‌نویسی هستیم که با همکاری یکدیگر، مرزهای هوش مصنوعی را گسترش دهند.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="card rounded-xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-600/10 rounded-full -translate-x-16 -translate-y-16"></div>
                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center mb-6">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">مأموریت ما</h3>
                                    <p className="text-slate-300 mb-6 leading-relaxed">
                                        مأموریت ما در پرامپت‌مستر، دموکراتیزه کردن دانش پرامپت‌نویسی و ایجاد پلتفرمی است که در آن افراد با هر سطح مهارتی بتوانند:
                                    </p>
                                    <ul className="space-y-3 text-slate-300">
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>مهارت‌های پرامپت‌نویسی خود را در محیطی رقابتی و دوستانه توسعه دهند</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>با جامعه‌ای از متخصصان و علاقه‌مندان به هوش مصنوعی ارتباط برقرار کنند</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>به منابع آموزشی با کیفیت و به‌روز دسترسی داشته باشند</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>در چالش‌های عملی و کاربردی شرکت کنند و بازخورد دریافت نمایند</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="card rounded-xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full translate-x-16 -translate-y-16"></div>
                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-full bg-purple-600/20 flex items-center justify-center mb-6">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">چشم‌انداز ما</h3>
                                    <p className="text-slate-300 mb-6 leading-relaxed">
                                        ما در پرامپت‌مستر به دنبال ایجاد آینده‌ای هستیم که در آن:
                                    </p>
                                    <ul className="space-y-3 text-slate-300">
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>پرامپت‌نویسی به عنوان یک مهارت اساسی در دنیای فناوری شناخته شود</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>همه افراد، فارغ از پیشینه فنی، بتوانند از قدرت هوش مصنوعی بهره‌مند شوند</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>جامعه پرامپت‌مستر به مرجعی معتبر برای استانداردها و بهترین شیوه‌های پرامپت‌نویسی تبدیل شود</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-400 ml-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>نوآوری در زمینه هوش مصنوعی با همکاری جمعی و اشتراک دانش تسریع شود</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold mb-6">تاریخچه <span className="gradient-text">پرامپت‌مستر</span></h2>
                            <p className="text-slate-300 max-w-3xl mx-auto hidden">
                                مسیر ما از یک ایده ساده تا تبدیل شدن به بزرگترین جامعه پرامپت‌نویسی فارسی‌زبان
                            </p>
                        </div>

                        <div className="relative pr-12">
                            <div className="absolute top-0 bottom-0 right-[18px] w-[3px] bg-gradient-to-b from-indigo-600 to-indigo-400"></div>

                            <div className="space-y-12">
                                <div className="relative">
                                    <div className="absolute w-4 h-4 rounded-full right-[11px] top-[24px] border-3 border-[#0f172a] z-1 bg-gradient-to-br from-indigo-400 to-indigo-600"></div>
                                    <div className="card rounded-xl p-6 mr-8">
                                        <h3 className="text-xl font-bold mb-2">۱۴۰۴ - تولد یک ایده</h3>
                                        <p className="text-slate-300">
                                            پرامپت‌مستر با یک ایده ساده در ذهن دکتر صادق زاده و تیم کوچکی از متخصصان هوش مصنوعی شکل گرفت. هدف اولیه، ایجاد پلتفرمی برای آموزش مهارت‌های پرامپت‌نویسی به علاقه‌مندان بود.
                                        </p>
                                    </div>
                                </div>

                                <div className="relative">
                                    <div className="absolute w-4 h-4 rounded-full right-[11px] top-[24px] border-3 border-[#0f172a] z-1 bg-gradient-to-br from-indigo-400 to-indigo-600"></div>
                                    <div className="card rounded-xl p-6 mr-8">
                                        <h3 className="text-xl font-bold mb-2">۱۴۰۴ - راه‌اندازی نسخه اولیه</h3>
                                        <p className="text-slate-300">
                                            اولین نسخه آزمایشی پرامپت‌مستر با امکانات محدود راه‌اندازی شد و در اختیار گروه کوچکی از کاربران قرار گرفت. بازخوردهای اولیه بسیار امیدوارکننده بود.
                                        </p>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
            </section>



            <section id="team" className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold mb-6">با <span className="gradient-text">تیم ما</span> آشنا شوید</h2>
                            <p className="text-slate-300 max-w-3xl mx-auto">
                                تیم پرامپت‌مستر متشکل از متخصصان باتجربه در زمینه هوش مصنوعی، یادگیری ماشین و توسعه نرم‌افزار است.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                                {teamMembers.map((member, index) => (
                                    <div key={index} className="team-card group relative rounded-xl overflow-hidden">
                                        <div className="aspect-w-3 aspect-h-4 bg-slate-800">
                                            <svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                                <rect width="200" height="250" fill="#1e293b"></rect>
                                                <circle cx="100" cy="80" r="50" fill={`var(--${member.color}-500)`} opacity="0.2"></circle>
                                                <circle cx="100" cy="80" r="35" fill="#1e293b"></circle>
                                                <path d="M50,250 L50,170 C50,130 150,130 150,170 L150,250" fill={`var(--${member.color}-500)`} opacity="0.2"></path>
                                            </svg>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                            <p className={`text-${member.color}-400 mb-3`}>{member.role}</p>
                                            <p className="text-slate-300 text-sm">{member.description}</p>
                                        </div>
                                        <div className="team-overlay absolute inset-0 bg-gradient-to-t from-slate-900/90 to-slate-900/50 opacity-0 transition-opacity duration-300 flex items-end p-6">
                                            <div>
                                                <p className="text-white mb-4">{member.overlay}</p>
                                                <div className="flex justify-center">
                                                    <a href="#" className="w-8 h-8 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-400 hover:bg-indigo-600/40 transition mx-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
                                                        </svg>
                                                    </a>
                                                    <a href="#" className="w-8 h-8 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-400 hover:bg-indigo-600/40 transition mx-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"></path>
                                                        </svg>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}



                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default AboutUs;