import { useState } from "react";
import { Link, useNavigate } from "react-router";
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

const API_URL = "http://127.0.0.1:8000/api";

function Auth() {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function switchForm(signup) {
    setIsSignup(signup);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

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

    setLoading(true);

    try {
      const endpoint = isSignup ? "/register/" : "/login/";

      const body = isSignup
        ? {
            first_name: firstName,
            last_name: lastName,
            email: email,
            password: password,
          }
        : {
            email: email,
            password: password,
          };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMessage =
          data.error || data.detail || Object.values(data).flat().join(" ");

        throw new Error(errorMessage || "Something went wrong.");
      }

      if (isSignup) {
        setIsSignup(false);
        setPassword("");
        setConfirmPassword("");
        setError("Account created! Please log in.");
      } else {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
        localStorage.setItem("user", JSON.stringify(data.user));
        console.log(data.user)
        if (data.user.is_staff) {
          navigate("/admin");
        } else {
          navigate("/shop");
        }
      }
    } catch (error) {
      setError(error.message);
    }

    setLoading(false);
  }

  return (
    <main className="relative min-h-screen bg-stone-100">
      <Link
        to="/"
        aria-label="Return to homepage"
        className="absolute right-5 top-5 z-20 rounded-full bg-white p-3 text-gray-900 shadow-sm transition hover:bg-stone-200"
      >
        <X size={22} />
      </Link>

      <div className="grid min-h-screen md:grid-cols-2">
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

        <div className="flex min-h-150 items-center justify-center px-6 py-12 sm:px-12 md:min-h-screen">
          <div className="w-full max-w-md">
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
                      className="w-full rounded-xl border border-stone-300 bg-white py-4 pl-11 pr-3 text-sm outline-none focus:border-gray-900"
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
                      className="w-full rounded-xl border border-stone-300 bg-white py-4 pl-11 pr-3 text-sm outline-none focus:border-gray-900"
                    />
                  </div>
                </div>
              )}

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
                  className="w-full rounded-xl border border-stone-300 bg-white py-4 pl-12 pr-4 text-sm outline-none focus:border-gray-900"
                />
              </div>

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
                  className="w-full rounded-xl border border-stone-300 bg-white py-4 pl-12 pr-12 text-sm outline-none focus:border-gray-900"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-gray-900"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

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
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white py-4 pl-12 pr-12 text-sm outline-none focus:border-gray-900"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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

              {error && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-4 font-semibold text-white transition hover:bg-gray-700 disabled:opacity-60"
              >
                {loading
                  ? "Please wait..."
                  : isSignup
                    ? "Create Account"
                    : "Log In"}

                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
              {isSignup ? "Already have an account?" : "Don't have an account?"}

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
