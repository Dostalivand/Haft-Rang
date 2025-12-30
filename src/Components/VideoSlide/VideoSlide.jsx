import React from 'react';

export default function VideoSlide({ title, video, cover }) {
    return (
        <div className="w-full h-full flex flex-col items-center gap-4">
            <div className="w-full bg-zinc-800 rounded-xl overflow-hidden border-2 border-orange-500">
                <video
                    src={video}
                    poster={cover}
                    className="w-full h-70 md:h-65.5 lg:h-82.5 object-cover aspect-video block cursor-pointer rounded-lg"
                    muted
                    playsInline
                    controls
                    preload="metadata"
                />
                <h3 className="text-white text-center text-sm py-2">
                    {title}
                </h3>
            </div>
        </div>
    );
}


