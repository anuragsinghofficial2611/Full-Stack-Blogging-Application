import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Calendar,
  FileText,
  PenSquare,
  Trash2,
  Plus,
} from "lucide-react";
import { useState, useEffect } from 'react'

const Profile = () => {


  const [posts, setPosts] = useState([]);
  const [user , setUser] = useState(null);

  const token = localStorage.getItem("token");

  const getuser = async () => {
    try {
      const response = await fetch("http://localhost:3000/user/profile",{
        method:"GET",
        headers:{
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();
      setUser(data);
      console.log(data)

    } catch (error) {
      console.log(error);
    }
  };

  const fetchPosts = async () => {
    try {
      const response = await fetch("http://localhost:3000/posts/getposts");

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();
      setPosts(data.posts);

    } catch (error) {
      console.log(error);
    }
  };


  useEffect(() => {

    getuser();
    // fetchPosts();
  }, []);

  const name = user.name||"loading..";
  const username = user.username || "loading..";
  const email = user.email || "loading..";
  const postslen = user.posts || "loading..";


  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900 rounded-3xl border border-slate-700 p-8 shadow-xl"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">

            <div className="flex items-center gap-6">

              {/* Avatar */}
              <div className="w-28 h-28 rounded-full bg-blue-600 flex items-center justify-center text-4xl font-bold">
                {name.charAt(0)}
              </div>

              {/* User Info */}
              <div>

                <h1 className="text-4xl font-bold">
                  {name}
                </h1>

                <p className="text-gray-400 text-lg">
                  @{username}
                </p>

                <div className="mt-5 space-y-2">

                  <div className="flex items-center gap-2 text-gray-300">
                    <Mail size={18} />
                    {email}
                  </div>

                  <div className="flex items-center gap-2 text-gray-300">
                    <FileText size={18} />
                    {postslen} Posts
                  </div>

                </div>

              </div>

            </div>

            {/* Buttons */}

            <div className="flex gap-4">

              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-xl font-medium">
                <PenSquare size={18} />
                Edit Profile
              </button>

            </div>

          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col justify-center items-center mt-10 gap-10 ">
          <input type="text" placeholder="create your new post.." className="bg-white/20 rounded-2xl h-50 w-200 px-10 py-5" />
          <button className="  gap-2 bg-green-600 hover:bg-green-700 transition px-5 min-w-30 text-center flex items-center py-3 rounded-xl font-medium">
            <Plus size={18} />
            Create Post
          </button>
        </motion.div>

        {/* Posts */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10"
        >
          <h2 className="text-3xl font-bold mb-8">
            My Posts
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">

              {/*  {user.post &&  user.posts.map((post) => (
                <motion.div
                  whileHover={{ y: -5 }}
                  key={post.id}
                  className="bg-slate-900 border border-slate-700 rounded-2xl p-6"
                >
                  <h3 className="text-2xl font-semibold mb-3">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 leading-7">
                    {post.content}
                  </p>

                </motion.div>
              ))} */}

          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Profile;