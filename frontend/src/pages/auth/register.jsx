import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { p } from "framer-motion/m";
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  const samePassword =
    confirmPassword === "" || password === confirmPassword;

  const handlesubmit = async (e) => {
    setLoading(true);
    console.log("request sent")
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/auth/register',
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            username,
            email,
            password
          })
        }
      )
      const data = await response.json();
      console.log(data);
      if (!data.success) {
        setError(true);
        setMessage(data.message)
      }
      if(data.success){
        setError(false);
        navigate('/login')
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 flex items-center justify-center px-4">
      {(loading) ? <p className="absolute text-black z-10 top-0 rounded-xl px-5 py-2 bg-white/50">Registering to the server...</p> : ""}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-gray-400 mt-2">
            Join our blogging community
          </p>
        </div>

        <form onSubmit={handlesubmit} className="space-y-5">

          {/* Name */}

          <div>
            <label className="text-gray-300 text-sm">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full mt-2 bg-black/40 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Username */}

          <div>
            <label className="text-gray-300 text-sm">
              Username
            </label>

            <input
              type="text"
              placeholder="@johndoe"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full mt-2 bg-black/40 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Email */}

          <div>
            <label className="text-gray-300 text-sm">
              Email
            </label>

            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-2 bg-black/40 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Password */}

          <div>
            <label className="text-gray-300 text-sm">
              Password
            </label>

            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-black/40 border border-gray-700 rounded-xl px-4 py-3 pr-12 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}

          <div>
            <label className="text-gray-300 text-sm">
              Confirm Password
            </label>

            <div className="relative mt-2">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className={`w-full border rounded-xl px-4 py-3 pr-12 bg-black/40 text-white placeholder-gray-500 outline-none transition ${samePassword
                  ? "border-gray-700 focus:border-blue-500"
                  : "border-red-500 focus:border-red-500"
                  }`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>

            {!samePassword && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-2"
              >
                Passwords do not match
              </motion.p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            disabled={!samePassword}
            className={`w-full py-3 rounded-xl font-semibold transition ${samePassword
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-700 text-gray-400 cursor-not-allowed"
              }`}
          >
            Create Account
          </motion.button>
        </form>
                {(error)?<p className = "text-red-400 text-center m-5">{message}</p>:""}
        <div className="mt-6 text-center text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;