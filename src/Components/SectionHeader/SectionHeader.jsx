import React from 'react'
import { FaRegArrowAltCircleLeft } from "react-icons/fa";


export default function SectionHeader({ title, btn, btntitle, icons }) {
    return (
        <>
            <div className='container' dir='rtl'>
                <div className='flex justify-between'>
                    {/* SectionHeader with icon and title */}
                    <div className='flex items-center gap-1.5'>
                        <span className='text-2xl text-orange-400'>{icons}</span>
                        <span className='text-2xl text-gray-200 dark:text-gray-100 Kalameh-Medium'>{title}</span>
                    </div>
                    {/* button with icon and title */}
                    {
                        btn ? (
                            <div className='flex items-center gap-1'>
                                <span className='text-base cursor-pointer hover:text-orange-400 transition-colors duration-300 text-gray-200'>{btntitle}</span>
                                <span className='text-base text-orange-400'><FaRegArrowAltCircleLeft /></span>
                            </div>
                        ) : null
                    }
                </div>
            </div>
        </>
    )
}
