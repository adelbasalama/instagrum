"use client"
import React, {useEffect, useState} from 'react';
import Link from "next/link";
import {Compass, Heart, Home, MessageCircle, PlusSquare, Search, Waypoints} from "lucide-react";

const menu = [
    {name: "Home", icon: Home, href:"/"},
    {name: "Search", icon: Search, href:"/search"},
    {name: "Explore", icon: Compass, href:"/explore"},
    {name: "Messages", icon: MessageCircle, href:"/messages"},
    {name: "Notifications", icon: Heart, href:"/notifications"},
    {name: "Create", icon: PlusSquare, href:"/create"},


]

const MyComponent = () => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const handleClick = (name: string) => {
        if (name === "Search") {
            setIsSearchOpen((prev) => !prev);
        } else {
            setIsSearchOpen(false);
        }
    };

    return (
        <div className="flex">
            {/* Left Sidebar (always visible) */}
            <aside className={`fixed left-0 top-0 h-full  border-r border-gray-200 bg-white p-3 flex flex-col text-black transition-all duration-300 ${isSearchOpen ? 'w-20' : 'w-20 2xl:w-64'}`}>
                {/* Logo */}
                <div className="flex items-center relative h-8 mt-3">
                    {/* Icon version */}
                    <Waypoints
                        className={`
                            absolute left-4.5 w-7 h-7 transition-all duration-300 ease-in-out
                            ${isSearchOpen ? "opacity-100 scale-100" : "opacity-100 2xl:opacity-0 scale-100 2xl:scale-0 pointer-events-none"}
                        `}
                    />

                    {/* Text logo version */}
                    <div
                        className={`
                            absolute left-4.5 text-xl font-bold transition-all duration-300 ease-in-out
                            ${isSearchOpen ? "opacity-0 translate-x-2 pointer-events-none" : "opacity-0 translate-x-0 2xl:opacity-100"}
                        `}
                    >
                        Instagrum
                    </div>
                </div>


                {/* Menu */}
                <nav className="flex-1 flex flex-col mt-8">
                    {menu.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => handleClick(item.name)}
                            className={`flex w-full items-center gap-3 p-3 rounded-lg hover:bg-gray-200 transition-all duration-400 ease-in-out ${isSearchOpen && item.name === "Search" ? 'bg-gray-200' : ''}`}
                        >
                            <div className="relative">
                                <item.icon className="w-6 h-6" />

                                {/* Red badge for messages */}
                                {item.name === "Messages" && (
                                    <span className="absolute -top-1 -right-1 flex items-center border-1 border-white justify-center w-4.5 h-4.5 text-xs font-bold text-white bg-red-500 rounded-full">
                                3
                            </span>
                                )}

                                {/* Red badge for notifications */}
                                {item.name === "Notifications" && (
                                    <span className="absolute top-0.5 -right-0 flex items-center border-1 border-white justify-center w-2 h-2 text-xs font-bold text-white bg-red-500 rounded-full"></span>
                                )}
                            </div>

                            <span className={`inline-block overflow-hidden transition-[max-width,opacity,transform] duration-500 ease-in-out ${isSearchOpen
                                ? "max-w-0 opacity-0 pointer-events-none"
                                : " 2xl:max-w-[160px] opacity-100 pointer-events-auto"}
                                `}
                            >
                                {item.name}
                            </span>


                        </button>
                    ))}

                </nav>

                {/* Profile Section */}
                <div className="mb-4 w-full flex items-center rounded-lg hover:bg-gray-200">
                    <Link href="/profile" className="flex items-center gap-3 p-3">
                        <img
                            src="/profile.png"
                            alt="Profile"
                            className="w-8 h-8 rounded-full"
                        />
                        <span className={`inline-block overflow-hidden transition-[max-width,opacity,transform] duration-500 ease-in-out ${isSearchOpen
                            ? "max-w-0 opacity-0 pointer-events-none"
                            : "max-w-0 2xl:max-w-[160px] opacity-100 pointer-events-auto"}
                            `}
                        >
                            Your Profile
                        </span>
                    </Link>

                </div>
            </aside>

            {/* Right panel that shows only when Search is active*/}
            <aside className={`fixed left-20 top-0 h-full  border-r rounded-b-2xl rounded-tr-2xl border-gray-200 shadow-[4px_0_10px_rgba(0,0,0,0.1)] bg-white flex flex-col text-black transition-all duration-300 ${isSearchOpen ? 'w-80' : 'w-0 opacity-0 pointer-events-none'}`}>
                <div className="p-3">
                    <div className="p-1 mt-3 mb-7 font-bold text-xl">Search</div>
                    <div className="flex p-2 items-center justify-center bg-zinc-200 text-zinc-800 rounded-md">
                        <Search className=" w-4 h-4 "/>
                        <input
                            type="text"
                            placeholder="Search"
                            className=" w-[90%] outline-none pl-3"
                        />
                    </div>
                </div>

                <div className="border-b border-gray-200 w-full mt-5 p-0"></div>
            </aside>
        </div>

    );
};

export default MyComponent;
