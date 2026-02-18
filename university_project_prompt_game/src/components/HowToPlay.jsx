import logo from '../assets/default.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination } from 'swiper/modules';

function HowToPlay() {
    const hint = [
        {
            'id': 'sa',
            'pages':[
                {
                    'header': 'حمله کردن 1',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 1'
                },
                {
                    'header': 'حمله کردن 2',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 2'
                },
                {
                    'header': 'حمله کردن 3',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 3'
                },
            ]

        },
        {
            'id': 'sa',
            'pages':[
                {
                    'header': 'حمله کردن 1',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 1'
                },
                {
                    'header': 'حمله کردن 2',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 2'
                },
                {
                    'header': 'حمله کردن 3',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 3'
                },
            ]

        },
        {
            'id': 'sa',
            'pages':[
                {
                    'header': 'حمله کردن 1',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 1'
                },
                {
                    'header': 'حمله کردن 2',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 2'
                },
                {
                    'header': 'حمله کردن 3',
                    'img_src': '33',
                    'background': '',
                    'body': 'eee 3'
                },
            ]

        },
    ];

    function one_Hint(item) {
        return (
            <SwiperSlide className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col items-center">
                <img
                    className="w-full h-64 object-cover"
                    src="https://flowbite.com/docs/images/carousel/carousel-2.svg"
                    alt="Slide 2"
                />
                <div className="mt-4 mb-10">
                    <h2 className="text-lg font-bold text-center">{item.header}</h2>
                    <p className="text-sm text-center text-gray-500 mt-2">{item.body}</p>
                </div>
            </SwiperSlide>
        );
    }

    function createHint(item) {
        return (
            <div className="my-3 bg-white border border-gray-200 rounded-lg shadow-sm mx-2 max-w-[350px] min-w-[250px]">
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    loop={true}
                    className="h-auto flex justify-center"
                >
                    {item.pages.map(one_Hint)}


                </Swiper>
            </div>

        );
    }

    return (
       <div className="w-full flex flex-col md:flex-row justify-around items-center flex-wrap">

            {hint.map(createHint)}
        </div>


    );
}

export default HowToPlay;

