import React from 'react';
import Link from "next/link";

const suggestions = [
    { username: "johndoe", name: "John Doe", img: "./profile.png" },
    { username: "janesmith", name: "Jane Smith", img: "./profile.png" },
    { username: "coolguy", name: "Cool Guy", img: "./profile.png" },
];

const MyComponent = () => {
    return (
        <aside className="w-80 h-screen top-0 p-6 pt-7 bg-white text-black">
            {/* Profile section*/}
            <div className="flex items-center gap-3 mb-6">
                <img
                    src="./profile.png"
                    alt="Profile"
                    className="w-12 h-12 rounded-full"
                />
                <div>
                    <p className="font-semibold">UserName</p>
                    <p className="text-sm text-gray-500">Name</p>
                </div>
            </div>

            {/* Suggestions */}
            <div className="mb-4 flex justify-between items-center">
                <p className="text-sm font-semibold text-gray-500">Suggestions for you</p>
                <Link href="#" className="text-xs font-semibold hover:underline text-black">See All</Link>
            </div>

            <div>
                {suggestions.map((s) => (
                    <div key={s.username} className="flex items-center justify-between pb-4">
                        <div className="flex items-center gap-3">
                            <img src={s.img} alt={s.username} className="w-10 h-10 rounded-full" />
                            <div>
                                <p className="text-sm font-semibold text-black">{s.username}</p>
                                <p className="text-xs text-gray-500">{s.name}</p>
                            </div>
                        </div>
                        <button className="text-xs font-semibold text-blue-500 hover:text-blue-700">
                            Follow
                        </button>
                    </div>
                ))}
            </div>

            {/* */}
            <div className="mt-10 text-xs text-gray-400 flex flex-wrap gap-2">
                <span>About</span> • <span>Help</span> • <span>API</span> • <span>Privacy</span>
                • <span>Terms</span> • <span>More</span>
            </div>

            <p className="mt-4 text-xs text-gray-400">© 2025 Instagrum</p>

        </aside>
    );
};

export default MyComponent;
