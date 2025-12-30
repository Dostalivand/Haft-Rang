import React from 'react'
import haftRangLogo from '../../images/7rang-logo.png'
import introducingHaftRangVideo from '../../videoSlider/Trailer.mp4'

export default function HeroSection() {
    return (
        <div className='flex flex-col md:flex-col lg:flex-row xl:flex-row justify-between items-center gap-8 pt-2 mt-15'>
            <div className='w-full xl:w-1/2'>
                {/* logo image */}
                <div className='flex justify-center lg:justify-start xl:justify-start mr-3'>
                    <img className='size-40' src={haftRangLogo} alt="haftRangLogo" />
                </div>
                {/* text */}
                <p className='text-gray-200 text-justify pb-4'>برنامه «هفت رنگ» یک فضای تازه، پویا و الهام‌بخش در حوزه سرگرمی و کشف استعدادهاست که با هدف ایجاد بستری سالم و حرفه‌ای برای نمایش توانایی‌های هنری و خلاقانه طراحی شده است. هفت رنگ با نگاهی فراگیر، مخاطبانی از تمام گروه‌های سنی را در بر می‌گیرد؛ از کودک و نوجوان گرفته تا جوان، بزرگسال و سالمند، و تلاش می‌کند برای هر سلیقه‌ای محتوایی جذاب، متنوع و باکیفیت ارائه دهد. این برنامه شامل بخش‌های مختلفی مانند خوانندگی، بازیگری، دوبله و آیتم‌های نمایشی و سرگرم‌کننده است که در کنار آن‌ها سوپرایزهای متنوع و متفاوتی برای مخاطبان در نظر گرفته شده تا تجربه‌ای تازه و غیرقابل پیش‌بینی را رقم بزند. یکی از بخش‌های مهم و هیجان‌انگیز هفت رنگ، مسابقات استعداد‌یابی آن است که به‌زودی آغاز خواهد شد و فرصتی واقعی برای دیده‌شدن استعدادهای ناشناخته فراهم می‌کند؛ مسیری برای رشد، معرفی و شکوفایی هنرمندان آینده است...</p>
            </div>
            {/* Video player */}
            <div className='w-full xl:w-1/2'>
                <video className="w-full h-87 max-w-full rounded-lg shadow object-cover" controls autoPlay muted playsInline loop>
                    <source src={introducingHaftRangVideo} type="video/mp4" />
                    لطفا مرورگر خود را رفرش کنید.
                </video>
            </div>
        </div>
    )
}

