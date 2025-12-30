import { useState } from "react";
import { IoCloseCircleSharp } from "react-icons/io5";

const Popup = ({ imageSrc }) => {
    const [show, setShow] = useState(true);

    if (!show) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* background */}
            <div
                className="absolute inset-0 bg-black/10 backdrop-blur-sm"
                onClick={() => setShow(false)}
            />
            {/* popup */}
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-2 max-w-sm w-full mx-4">
                {/* button */}
                <button
                    onClick={() => setShow(false)}
                    className="absolute top-3 right-3 text-orange-400 hover:text-orange-500 text-4xl font-bold cursor-pointer transition-all"
                >
                    <IoCloseCircleSharp />
                </button>
                {/* img */}
                <img
                    src={imageSrc}
                    alt="Popup"
                    className="w-full h-auto rounded-xl object-cover"
                />
            </div>
        </div>
    );
};

export default Popup;
