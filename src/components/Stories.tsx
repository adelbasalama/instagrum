import React from 'react';

const stories = [
    { username: "yourstory", img: "./profile.png", isOwn: true },
    { username: "johndoe", img: "./profile.png" },
    { username: "janesmith", img: "./profile.png" },
    { username: "coolguy", img: "./profile.png" },
    { username: "traveler1", img: "./profile.png" },
    { username: "traveler2", img: "./profile.png" },
    { username: "traveler3", img: "./profile.png" },
];

const MyComponent = () => {
    return (
        <div className="items-centeofile1pngext-black text-black pt-7">
            <div className="flex items-center gap-6">
                <span className="font-bold text-black">For you</span>
                <span className="font-bold text-gray-400">Following</span>
            </div>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar gp-4 border-t border-gray-200 bg-white px-4 py-5 mt-2 mb-6">
                {stories.map((story) => (
                    <div key={story.username} className="flex flex-col items-center">

                        <div className="w-22 h-22 rounded-full p-[3px] bg-gradient-to-tr from-yellow-400 to-pink-600">
                            <img
                                src={story.img}
                                alt={story.username}
                                className="w-full h-full rounded-full border-3 border-white object-cover"
                            />
                        </div>
                        <p className="text-xs mt-1 truncate w-20 text-center">
                            {story.isOwn ? "Your story" : story.username}
                        </p>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default MyComponent;
