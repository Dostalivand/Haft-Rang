import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FaVideo } from 'react-icons/fa';
import SectionHeader from '../SectionHeader/SectionHeader';
import VideoSlide from '../VideoSlide/VideoSlide';
import 'swiper/css';
import 'swiper/css/navigation';

export default function UserVideosSlider() {
  const slides = [
    { id: 1, title: 'ارسالی از کائن', video: new URL('../../videoSlider/1.mp4', import.meta.url).href },
    { id: 2, title: 'ارسالی از حامد بدیعی', video: new URL('../../videoSlider/2.mp4', import.meta.url).href },
    { id: 3, title: 'ارسالی از کائن', video: new URL('../../videoSlider/3.mp4', import.meta.url).href },
    { id: 4, title: 'ارسالی از محمد زاده', video: new URL('../../videoSlider/4.mp4', import.meta.url).href },
    { id: 5, title: 'ارسالی از کائن', video: new URL('../../videoSlider/5.mp4', import.meta.url).href },
    { id: 6, title: 'ارسالی از کائن', video: new URL('../../videoSlider/6.mp4', import.meta.url).href },
    { id: 7, title: 'ارسالی از کائن', video: new URL('../../videoSlider/7.mp4', import.meta.url).href },
    { id: 8, title: 'ارسالی از محمد زاد', video: new URL('../../videoSlider/8.mp4', import.meta.url).href },
  ];

  return (
    <>
      <div className="my-5">
        <SectionHeader
          title="هنرنمایی کاربران"
          icons={<FaVideo />}
          btn="true"
          btntitle="مشاهده همه"
        />
      </div>
      {/* Displays slider */}
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        slidesPerView={5}
        slidesPerGroup={1}
        grabCursor={true}
        simulateTouch={true}
        className="cursor-grab"
        breakpoints={{
          0: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {slides.map(slide => (
          <SwiperSlide key={slide.id}>
            <VideoSlide
              title={slide.title}
              video={slide.video}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}


