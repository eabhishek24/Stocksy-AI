import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

const Signup = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { email, password, username } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (err) =>
    toast.error(err, {
      position: "top-right",
      theme: "dark",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "top-right",
      theme: "dark",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/signup`,
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          navigate("/");
        }, 1000);

        setInputValue({
          email: "",
          password: "",
          username: "",
        });
      } else {
        handleError(message);
      }
    } catch (error) {
      handleError("An error occurred during signup. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const videoSrc = "/media/stocksy-bg.mp4";
  const videoPoster = "/media/stocksy-bg.jpg";

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-dark-900 via-dark-900 to-black text-white md:flex-row">
      <div className="relative order-1 h-64 w-full overflow-hidden md:order-2 md:h-auto md:w-1/2">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          poster={videoPoster}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-[rgba(18,12,27,0.75)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-transparent to-blue-900/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(236,72,153,0.25),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(59,130,246,0.2),transparent_50%)]" />
      </div>

      <div className="relative order-2 flex w-full items-center justify-start px-4 py-8 pl-10 md:order-1 md:w-1/2 md:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-y-0 right-[-1px] w-24 bg-gradient-to-r from-[#38235c]/90 via-[#38235c]/60 to-transparent md:w-32 lg:w-40" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg"
        >
          <Card className="relative overflow-hidden border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.45)] md:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-50" />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative mb-6 text-center"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                Create your
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                Stocksy AI Account
              </h2>
              <p className="mt-3 text-sm text-white/70">
                Start unlocking AI-driven investment strategies in minutes.
              </p>
            </motion.div>

            <form onSubmit={handleSubmit} className="relative space-y-5">
              <Input
                label="Username"
                type="text"
                name="username"
                value={username}
                onChange={handleOnChange}
                placeholder="Enter your username"
                required
              />

              <Input
                label="Email"
                type="email"
                name="email"
                value={email}
                onChange={handleOnChange}
                placeholder="Enter your email"
                required
              />

              <Input
                label="Password"
                type="password"
                name="password"
                value={password}
                onChange={handleOnChange}
                placeholder="Enter your password"
                required
              />

              <Button
                type="submit"
                variant="primary"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white shadow-lg shadow-purple-500/30 transition-shadow hover:shadow-purple-500/50"
              >
                {isLoading ? "Creating account..." : "Sign Up"}
                <FiArrowRight className="ml-2 inline-block" />
              </Button>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative mt-6 text-center text-sm text-white/70"
            >
              <p>
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-blue-300 transition-colors hover:text-blue-200"
                >
                  Log in
                </Link>
              </p>
            </motion.div>
          </Card>
        </motion.div>
      </div>
      <ToastContainer theme="dark" />
    </div>
  );
};

export default Signup;