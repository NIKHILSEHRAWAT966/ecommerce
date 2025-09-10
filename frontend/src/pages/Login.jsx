import React, { useContext, useState } from "react";
import Logo from "../assets/logo.png";
import Google from "../assets/Google.png";
import { useNavigate } from "react-router-dom";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { IoEyeSharp } from "react-icons/io5";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase";
import { userDataContext } from "../context/UserContext";
import { toast } from "react-toastify";

function Login() {
  let [show, setShow] = useState(false);
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let { serverUrl } = useContext(authDataContext);
  let { getCurrentUser } = useContext(userDataContext);

  let navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      let result = await axios.post(
        serverUrl + "/api/auth/login",
        { email, password },
        { withCredentials: true }
      );
      console.log(result.data);
      toast.success("Login successful!");
      getCurrentUser();
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Login failed!");
    }
  };

  const googlelogin = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      let user = response.user;
      let name = user.displayName;
      let email = user.email;

      const result = await axios.post(
        serverUrl + "/api/auth/googlelogin",
        { name, email },
        { withCredentials: true }
      );
      console.log(result.data);
      getCurrentUser();
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0c2025] flex flex-col items-center justify-center px-4">
      {/* Logo & Title */}
      <div
        className="absolute top-6 left-6 flex items-center gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img className="w-10" src={Logo} alt="Logo" />
        <h1 className="text-xl font-bold text-white tracking-wide">
          E-Commerce
        </h1>
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 flex flex-col items-center">
        <h2 className="text-2xl font-semibold text-white mb-2">
          Welcome Back
        </h2>
        <p className="text-gray-300 text-sm mb-6">
          Login to continue shopping with us
        </p>

        {/* Google Login */}
        <button
          onClick={googlelogin}
          className="w-full h-12 flex items-center justify-center gap-3 bg-white text-gray-800 font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
        >
          <img src={Google} alt="Google" className="w-5 h-5" />
          Sign in with Google
        </button>

        {/* Divider */}
        <div className="flex items-center w-full my-5">
          <div className="flex-grow h-px bg-gray-500/40"></div>
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-grow h-px bg-gray-500/40"></div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="w-full flex flex-col gap-4 text-white"
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-4 rounded-lg bg-transparent border border-gray-500/50 focus:border-indigo-400 outline-none placeholder-gray-300"
          />

          <div className="relative w-full">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 pr-10 rounded-lg bg-transparent border border-gray-500/50 focus:border-indigo-400 outline-none placeholder-gray-300"
            />
            {show ? (
              <IoEyeSharp
                onClick={() => setShow(false)}
                className="absolute right-3 top-3 w-6 h-6 text-gray-400 cursor-pointer"
              />
            ) : (
              <MdOutlineRemoveRedEye
                onClick={() => setShow(true)}
                className="absolute right-3 top-3 w-6 h-6 text-gray-400 cursor-pointer"
              />
            )}
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg font-semibold shadow-lg hover:scale-[1.02] transition-all"
          >
            Login
          </button>
        </form>

        {/* Signup link */}
        <p className="mt-6 text-sm text-gray-300">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-indigo-400 cursor-pointer hover:underline"
          >
            Create one
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
