// import React from 'react'
// import backgroundImg from '../../images/ActorsCover.jpg'
// import SectionHeader from '../SectionHeader/SectionHeader';
// import { FaUsers } from "react-icons/fa6";


// export default function Actors({ actorPhoto }) {
//     return (
//         <>
//             <div className='my-5'>
//                 <SectionHeader title="عوامل و بازیگران"
//                     icons={<FaUsers />} />
//             </div>
//             {/* Background & images */}
//             <div className="bg-bottom bg-no-repeat bg-cover rounded-xl h-full w-full text-white relative flex items-center justify-center"
//                 style={{ backgroundImage: `url(${backgroundImg})` }}>
//                 <div className="flex flex-col items-center justify-center w-full">
//                     <div className="text-nowrap my-8">
//                         <p className="font-Moraba text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
//                             هفت رنگیا
//                         </p>
//                     </div>
//                     <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-1 pt-7 px-4 sm:px-6 lg:px-0 max-w-6xl mx-auto place-items-center mb-5">
//                         {actorPhoto.map((photo, index) => (
//                             <img
//                                 key={index}
//                                 className="size-25 rounded-full shadow-lg hover:rotate-9 duration-600 cursor-pointer"
//                                 src={photo}
//                                 alt="Actor image"
//                             />
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }




// import React from 'react'
// import backgroundImg from '../../images/ActorsCover.jpg'
// import SectionHeader from '../SectionHeader/SectionHeader';
// import { FaUsers } from "react-icons/fa6";

// export default function Actors({ actorPhoto }) {
//     return (
//         <>
//             <div className='my-5'>
//                 <SectionHeader title="عوامل و بازیگران"
//                     icons={<FaUsers />} />
//             </div>
//             {/* Background & images */}
//             <div className="bg-bottom bg-no-repeat bg-cover rounded-xl h-full w-full text-white relative flex items-center justify-center"
//                 style={{ backgroundImage: `url(${backgroundImg})` }}>
//                 <div className="flex flex-col items-center justify-center w-full">
//                     <div className="text-nowrap my-8">
//                         <p className="font-Moraba text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
//                             هفت رنگیا
//                         </p>
//                     </div>
//                     <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-1 pt-7 px-4 sm:px-6 lg:px-0 max-w-6xl mx-auto place-items-center mb-5">
//                         {actorPhoto.map((photo, index) => (
//                             <div key={index} className="flex flex-col items-center group cursor-pointer">
//                                 <img
//                                     className="size-25 rounded-full shadow-lg hover:-translate-y-2 duration-600"
//                                     src={photo}
//                                     alt="Actor image"
//                                 />
//                                 {/* Glass box زیر تصویر */}
//                                 <div className="mt-2 w-full max-w-25 text-center px-2 py-1 bg-white bg-opacity-20 backdrop-blur-md rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                                     <span className="text-black text-sm Dana">متن</span>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }





import React from 'react'
import backgroundImg from '../../images/ActorsCover.jpg'
import SectionHeader from '../SectionHeader/SectionHeader';
import { FaUsers } from "react-icons/fa6";

export default function Actors({ actorPhoto, actorNames }) {
    return (
        <>
            <div className='my-5'>
                <SectionHeader title="عوامل و بازیگران"
                    icons={<FaUsers />} />
            </div>
            {/* Background & images */}
            <div className="bg-bottom bg-no-repeat bg-cover rounded-xl h-full w-full text-white relative flex items-center justify-center"
                style={{ backgroundImage: `url(${backgroundImg})` }}>
                <div className="flex flex-col items-center justify-center w-full">
                    <div className="text-nowrap my-8">
                        <p className="font-Moraba text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
                            هفت رنگیا
                        </p>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-1 pt-7 px-4 sm:px-6 lg:px-0 max-w-6xl mx-auto place-items-center mb-5">
                        {actorPhoto.map((photo, index) => (
                            <div key={index} className="flex flex-col items-center group cursor-pointer">
                                <img
                                    className="size-25 rounded-full shadow-lg hover:-translate-y-2 duration-600"
                                    src={photo}
                                    alt={`Actor ${index}`}
                                />
                                {/* Glass box زیر تصویر */}
                                <div className="mt-2 w-full max-w-25 text-center px-2 py-1 bg-slate-800 bg-opacity-20 backdrop-blur-md rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-gray-200 text-sm Dana-Bold">
                                        {actorNames[index]}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
