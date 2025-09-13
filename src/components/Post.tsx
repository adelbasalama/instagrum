import React from 'react';
import {Bookmark, Ellipsis, Heart, MessageCircle, Send} from "lucide-react";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
const MyComponent = ({ post }) => {
    return (
        <div className="bg-white border-b border-gray-200 w-117 text-black">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 p-3">
                <div className="flex items-center gap-4">
                    <img
                        src={post.avatar}
                        alt={post.user}
                        className="w-10 h-10 rounded-full"
                    />
                    <div className="flex items-center gap-1">
                        <span className="font-semibold">{post.user}</span>

                        <span className="text-gray-400">• 12h</span>
                    </div>
                </div>
                <Ellipsis className="w-6 h-6 cursor-pointer hover:text-gray-400 transition-colors duration-200 ease-in-out" />
            </div>

            {/* Image */}
            <img src={post.image} alt="Post" className="w-full"/>

            {/* Actions */}
            <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-4">
                    <Heart className="w-6 h-6 cursor-pointer hover:text-red-500 transition-colors duration-200 ease-in-out" />
                    <MessageCircle className="w-6 h-6 cursor-pointer hover:text-red-500 transition-colors duration-200 ease-in-out"/>
                    <Send className="w-6 h-6 cursor-pointer hover:text-red-500 transition-colors duration-200 ease-in-out"/>
                </div>
                <Bookmark className="w-6 h-6 cursor-pointer hover:text-red-500 transition-colors duration-200 ease-in-out"/>
            </div>

            {/* Likes */}
            <div className="px-4 font-semibold text-sm">{post.likes} likes</div>

            {/* Caption */}
            <div className="px-4 py-2 text-sm">
                <span className="font-semibold mr-2">{post.user}</span>
                {post.caption}
            </div>

            {/* Comments */}
            <div className="px-4 text-sm text-gray-500 mb-2">
                View all {post.comments} comments
            </div>

            {/* Input */}
            <div className="px-4 ">
                <input
                    type="text"
                    placeholder="Add a comment..."
                    className="w-full text-sm  outline-none"
                />
            </div>
        </div>
    );
};

export default MyComponent;
