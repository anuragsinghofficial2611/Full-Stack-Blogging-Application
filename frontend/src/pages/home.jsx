import React from "react";
import {
  PenSquare,
  Users,
  ShieldCheck,
  UserCircle,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { HashLink } from "react-router-hash-link"
import { Link } from 'react-router'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}

      <nav className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div className="flex items-center gap-2">
            <BookOpen className="text-indigo-500" size={30} />
            <h1 className="text-2xl font-bold">BlogSpace</h1>
          </div>

          <div className="hidden md:flex gap-10 text-gray-300">
            <HashLink smooth to="#" className="hover:text-white">Home</HashLink>
            <HashLink smooth to="#features" className="hover:text-white">Features</HashLink>
            <HashLink smooth to="#explore" className="hover:text-white">Explore</HashLink>
          </div>

          <div className="flex gap-3">
            <Link to = "/login" className="px-5 py-2 rounded-lg border border-gray-700 hover:bg-gray-900">
              Login
            </Link>

            <Link to = "/register" className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700">
              Register
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-6 py-28">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <div>

            <span className="bg-indigo-600/20 text-indigo-400 px-4 py-2 rounded-full text-sm">
              Share Ideas. Inspire People.
            </span>

            <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight">
              Write stories
              <br />
              that the
              <span className="text-indigo-500"> world remembers.</span>
            </h1>

            <p className="mt-8 text-gray-400 text-lg leading-8">
              BlogSpace is a modern blogging platform where creators can
              publish articles, explore content from other writers, build
              their profile, and connect with readers worldwide.
            </p>

            <div className="mt-10 flex gap-5">

              <Link to = "/login" className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-xl flex items-center gap-2 font-semibold">
                Start Writing
                <ArrowRight size={18} />
              </Link>

              <Link to = "/login" className="border border-gray-700 hover:bg-gray-900 px-8 py-4 rounded-xl">
                Explore Blogs
              </Link>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="absolute -top-8 -left-8 w-60 h-60 bg-indigo-600 rounded-full blur-[120px] opacity-40"></div>

            <div className="relative bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center">
                  <UserCircle size={34} />
                </div>

                <div>
                  <h3 className="font-semibold text-xl">John Doe</h3>
                  <p className="text-gray-400">@johndoe</p>
                </div>

              </div>

              <div className="mt-8 bg-gray-950 rounded-xl p-6">

                <span className="text-indigo-500 text-sm">
                  Technology
                </span>

                <h2 className="text-2xl font-bold mt-3">
                  Why Every Developer Should Start Blogging
                </h2>

                <p className="mt-4 text-gray-400 leading-7">
                  Writing helps you learn faster, build your personal
                  brand, and share knowledge with thousands of developers
                  around the world.
                </p>

              </div>

              <div className="flex justify-between mt-8 text-gray-400">

                <span>❤️ 1.2k Likes</span>
                <span>💬 238 Comments</span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Features */}

      <section id="features" className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-center text-4xl font-bold">
          Everything you need
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-2xl mx-auto">
          A complete blogging platform for writers and readers.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <PenSquare className="text-indigo-500" size={42} />
            <h3 className="mt-6 text-xl font-semibold">
              Create Blogs
            </h3>
            <p className="text-gray-400 mt-4">
              Write beautiful articles using an easy editor.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <Users className="text-indigo-500" size={42} />
            <h3 className="mt-6 text-xl font-semibold">
              Community
            </h3>
            <p className="text-gray-400 mt-4">
              Discover and follow talented writers.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <UserCircle className="text-indigo-500" size={42} />
            <h3 className="mt-6 text-xl font-semibold">
              User Profile
            </h3>
            <p className="text-gray-400 mt-4">
              Manage your blogs and personal profile.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <ShieldCheck className="text-indigo-500" size={42} />
            <h3 className="mt-6 text-xl font-semibold">
              Secure Authentication
            </h3>
            <p className="text-gray-400 mt-4">
              JWT authentication keeps your account safe.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section id="explore" className="py-24 bg-gradient-to-r from-indigo-600 to-purple-700">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold"> 
            Ready to share your story?
          </h2>

          <p className="mt-6 text-lg text-gray-200">
            Join thousands of writers and readers building an amazing
            community.
          </p>

          <Link to = "/register" className="mt-15 bg-white text-black px-10 py-4 rounded-xl font-semibold hover:scale-105 transition">
            Create Free Account
          </Link>

        </div>

      </section>

      {/* Footer */}

      <footer className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center">

          <div className="flex items-center gap-2">
            <BookOpen className="text-indigo-500" />
            <span className="font-semibold">BlogSpace</span>
          </div>

          <p className="text-gray-500 mt-5 md:mt-0">
            © 2026 BlogSpace. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Home;