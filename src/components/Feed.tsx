import React from 'react';
import {Postpone} from "next/dist/server/app-render/dynamic-rendering";
import Post from "@/components/Post";
import Stories from "@/components/Stories";

const posts = [
    {
        id: 1,
        user: "johndoe",
        avatar: "./profile.png",
        image: "./sample.png",
        caption: "Beautiful sunset 🌅 #nature",
        likes: 120,
        comments: 15,
    },
    {
        id: 2,
        user: "janesmith",
        avatar: "./profile.png",
        image: "./sample.png",
        caption: "Weekend vibes ✨",
        likes: 89,
        comments: 9,
    },
    {
        id: 3,
        user: "janesmith",
        avatar: "./profile.png",
        image: "./sample.png",
        caption: "Weekend vibes ✨",
        likes: 89,
        comments: 9,
    },
    {
        id: 4,
        user: "janesmith",
        avatar: "./profile.png",
        image: "./sample.png",
        caption: "Weekend vibes ✨",
        likes: 89,
        comments: 9,
    },
    {
        id: 5,
        user: "janesmith",
        avatar: "./profile.png",
        image: "./sample.png",
        caption: "Weekend vibes ✨",
        likes: 89,
        comments: 9,
    },
];

const MyComponent = () => {
    return (
        <div>
            {/* Stories */}
            <Stories />

            {/* Posts */}
            <div className="flex flex-col items-center">
                {posts.map((post) => (
                    <Post key={post.id} post={post} />
                ))}
            </div>

        </div>
    );
};

export default MyComponent;
