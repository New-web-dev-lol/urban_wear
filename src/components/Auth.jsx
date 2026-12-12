
import { useState } from "react";
import { Link } from "react-router";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  X,
} from "lucide-react";

import shoeImage from "../assets/images/urbanwear.png";

function Auth() {
  const [isSignup, setIsSignup] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");

  function switchForm(signup) {
    setIsSignup(signup);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      (isSignup && firstName.trim() === "") ||
      (isSignup && lastName.trim() === "") ||
      email.trim() === "" ||
      password.trim() === "" ||
      (isSignup && confirmPassword.trim() === "")
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isSignup && password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setError("");
    alert(isSignup ? "Account details submitted!" : "Login details submitted!");
  }

  return (
    <main className="relative min-h-screen bg-stone-100">

      {/* Close Button */}
      <Link
        to="/"
        aria-label="Return to homepage"
        className="absolute right-5 top-5 z-20 rounded-full bg-white p-3 text-gray-900 shadow-sm transition hover:bg-stone-200"
      >
        <X size={22} />
      </Link>

      <div className="grid min-h-screen md:grid-cols-2">

        {/* Left Image Section */}
        <div className="relative min-h-80 md:min-h-screen">
          <img
            src={shoeImage}
            alt="UrbanWear footwear collection"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute bottom-10 left-8 right-8 text-white sm:bottom-16 sm:left-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest">
              Welcome to UrbanWear
            </p>

            <h1 className="max-w-lg text-4xl font-bold sm:text-5xl">
              Your style. Your steps.
            </h1>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
              Discover footwear that brings together everyday comfort,
              effortless style and confidence.
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="flex min-h-150 items-center justify-center px-6 py-12 sm:px-12 md:min-h-screen">
          <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-stone-500">
                UrbanWear Account
              </p>

              <h2 className="text-3xl font-bold text-gray-900">
                {isSignup ? "Create an account" : "Welcome back"}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {isSignup
                  ? "Join UrbanWear and find your next favourite pair."
                  : "Log in to continue shopping with UrbanWear."}
              </p>
            </div>

            {/* Form Tabs */}
            <div className="mb-8 grid grid-cols-2 rounded-xl bg-stone-200 p-1">
              <button
                type="button"
                onClick={() => switchForm(true)}
                className={`rounded-lg py-3 text-sm font-semibold transition ${
                  isSignup
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Sign Up
              </button>

              <button
                type="button"
                onClick={() => switchForm(false)}
                className={`rounded-lg py-3 text-sm font-semibold transition ${
                  !isSignup
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Log In
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name Fields */}
              <div className="min-h-14">
                {isSignup && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <UserRound
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                      />

                      <input
                        type="text"
                        placeholder="First name"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        className={`w-full rounded-xl border bg-white py-4 pl-11 pr-3 text-sm outline-none transition focus:border-gray-900 ${
                          error && firstName.trim() === ""
                            ? "border-red-500"
                            : "border-stone-300"
                        }`}
                      />
                    </div>

                    <div className="relative">
                      <UserRound
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                      />

                      <input
                        type="text"
                        placeholder="Last name"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        className={`w-full rounded-xl border bg-white py-4 pl-11 pr-3 text-sm outline-none transition focus:border-gray-900 ${
                          error && lastName.trim() === ""
                            ? "border-red-500"
                            : "border-stone-300"
                        }`}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                />

                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={`w-full rounded-xl border bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-gray-900 ${
                    error && email.trim() === ""
                      ? "border-red-500"
                      : "border-stone-300"
                  }`}
                />
              </div>

              {/* Password */}
              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={`w-full rounded-xl border bg-white py-4 pl-12 pr-12 text-sm outline-none transition focus:border-gray-900 ${
                    error && password.trim() === ""
                      ? "border-red-500"
                      : "border-stone-300"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-gray-900"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Confirm Password */}
              {isSignup && (
                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    className={`w-full rounded-xl border bg-white py-4 pl-12 pr-12 text-sm outline-none transition focus:border-gray-900 ${
                      error &&
                      (confirmPassword.trim() === "" ||
                        password !== confirmPassword)
                        ? "border-red-500"
                        : "border-stone-300"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-gray-900"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-4 font-semibold text-white transition hover:bg-gray-700"
              >
                {isSignup ? "Create Account" : "Log In"}
                <ArrowRight size={18} />
              </button>
            </form>

            {/* Switch Forms */}
            <p className="mt-8 text-center text-sm text-gray-500">
              {isSignup
                ? "Already have an account?"
                : "Don't have an account?"}

              <button
                type="button"
                onClick={() => switchForm(!isSignup)}
                className="ml-2 font-semibold text-gray-900 hover:underline"
              >
                {isSignup ? "Log In" : "Sign Up"}
              </button>
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}

export default Auth;
