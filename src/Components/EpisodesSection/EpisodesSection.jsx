import React from 'react'
import SectionHeader from '../SectionHeader/SectionHeader'
import { LuPartyPopper } from "react-icons/lu";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import VideoSlide from '../VideoSlide/VideoSlide';
import 'swiper/css';
import 'swiper/css/navigation';

export default function EpisodesSection() {
    const slides = [
        {
            id: 1,
            title: 'قسمت اول',
            video: new URL('../../videoSlider/show/part1.mp4', import.meta.url).href,
            cover: new URL('../../videoSlider/covers/7rang-logo.png', import.meta.url).href,
        },
        {
            id: 2,
            title: 'قسمت دوم',
            video: new URL('../../videoSlider/show/KAEN.mp4', import.meta.url).href,
            cover: new URL('../../videoSlider/covers/KAEN.jpg', import.meta.url).href,
        },
        {
            id: 3,
            title: 'قسمت سوم',
            video: new URL('../../videoSlider/show/Mag-B.mp4', import.meta.url).href,
            cover: new URL('../../videoSlider/covers/Mag-B.jpg', import.meta.url).href,
        },
        {
            id: 4,
            title: 'قسمت چهارم',
            video: new URL('../../videoSlider/show/MAHO.mp4', import.meta.url).href,
            cover: new URL('../../videoSlider/covers/MAHO.jpg', import.meta.url).href,
        },
        {
            id: 5,
            title: 'قسمت پنجم',
            video: new URL('../../videoSlider/show/Shalo.mp4', import.meta.url).href,
            cover: new URL('../../videoSlider/covers/Shalo.jpg', import.meta.url).href,
        },
        {
            id: 6,
            title: 'قسمت ششم',
            video: new URL('../../videoSlider/show/Taher.mp4', import.meta.url).href,
            cover: new URL('../../videoSlider/covers/Taher.jpg', import.meta.url).href,
        },
    ];

    return (
        <>
            <div className='mt-8 mb-6'>
                <SectionHeader
                    title="قسمت های برنامه"
                    icons={<LuPartyPopper />}
                    btn="true"
                    btntitle="مشاهده همه"
                />
            </div>

            <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={30}
                slidesPerView={1}
                grabCursor={true}
                simulateTouch={true}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
            >
                {slides.map(slide => (
                    <SwiperSlide key={slide.id}>
                        <VideoSlide
                            title={slide.title}
                            video={slide.video}
                            cover={slide.cover}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </>
    )
}




