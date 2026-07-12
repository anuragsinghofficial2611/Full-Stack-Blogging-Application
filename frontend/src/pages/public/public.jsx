import React from "react";
import { motion } from "framer-motion";
import {
    Search,
    PenSquare,
    Heart,
    MessageCircle,
    User,
} from "lucide-react";
import { useState, useEffect } from 'react'

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const [creatingpost, setCreatingpost] = useState(false);

    const token = localStorage.getItem("token");
    // console.log(token)
    const getUser = async () => {
        const response = await fetch("http://localhost:3000/getuser/user", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            }
        });
        const data = await response.json();
        await console.log("userdata", data);
        setUser(data);
    }

    const fetchPosts = async () => {
        try {
            const response = await fetch("http://localhost:3000/posts/getposts");

            if (!response.ok) {
                throw new Error("Failed to fetch posts");
            }

            const data = await response.json();
            setPosts(data.posts.reverse());


        } catch (error) {
            console.log(error);
        }
    };

    const createpost = async (e) => {
        e.preventDefault();
        setCreatingpost(true);
        try {
            console.log('request is being created')
            const response = await fetch('http://localhost:3000/post/create',
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        title,
                        description
                    })
                }
            );
            console.log('request created')
            const data = await response.json();
            fetchPosts();
            console.log(data);
            if (!response) {
                throw new Error;
            }
        } catch (error) {
            console.log("something went wrong ");
        } finally {
            setCreatingpost(false);
        }
    }


    useEffect(() => {
        fetchPosts();
        getUser();
    }, []);


    return (
        <div className="min-h-screen bg-slate-950 text-white">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-blue-500">
                        BlogSphere
                    </h1>

                    {/* <div className="hidden md:flex items-center bg-slate-800 rounded-xl px-4 py-2 w-96">
                            <Search size={18} className="text-gray-400" />
                            <input
                                className="bg-transparent outline-none ml-3 w-full"
                                placeholder="Search posts..."
                            />
                        </div> */}

                    <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center">
                        <User />
                    </div>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto px-5 py-8">

                {/* Create Post */}

                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-10"
                >
                    <h2 className="text-xl font-semibold mb-4">
                        Create a New Post
                    </h2>

                    <form onSubmit={createpost}>
                        <input
                            type="text"
                            placeholder="Post Title..."
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-slate-800 rounded-lg p-3 mb-4 outline-none"
                        />

                        <textarea
                            rows="5"
                            placeholder="What's on your mind?"
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-slate-800 rounded-lg p-3 outline-none resize-none"
                        />

                        <button className="mt-4 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl transition"
                            type="submit"
                        >
                            <PenSquare size={18} />
                            Publish
                        </button>
                    </form>
                    {(creatingpost) ? <p className="text-center text-white bg-white/10">Creating Post....</p> : ""}
                </motion.div>

                {/* Feed */}
                <h2 className="text-3xl font-bold mb-8">
                    Latest Posts
                </h2>

                <div className="space-y-8">
                    {posts.map((post) => (
                        <motion.div
                            key={post._id}
                            whileHover={{ y: -4 }}
                            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
                        >
                            <h2 className="text-2xl font-bold mb-3">
                                {post.title}
                            </h2>

                            <p className="text-gray-300">
                                {post.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Floating Button (Mobile) */}
            <button className="md:hidden fixed bottom-6 right-6 bg-blue-600 w-16 h-16 rounded-full shadow-lg flex items-center justify-center">
                <PenSquare size={24} />
            </button>
        </div>
    );
};

export default Home;