

"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
export default function LoginPage() 
{
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main className="grid min-h-screen grid-cols-1 md:grid-cols-2">

      {/* Branding section */}
      
{/* Branding section */}
<section className="relative flex items-center justify-center bg-[#FCECEF] p-10">
  <div className="w-full max-w-lg">

    {/* Logo */}
    <div className="flex items-center absolute left-8 top-5 gap-3">
      <Image
        src="/images/logo.svg"
        alt="Pulse_care logo"
        width={55}
        height={55}
        priority
      />
      <h1 className="brand-heading text-3xl font-bold">
        Pulse_care
      </h1>
    </div>
    <br />

    {/* Medical illustration */}
    <div className="my-8">
      <Image
        src="/images/illustration.svg"
        alt="Blood donation medical illustration"
        width={150}
        height={100}
         className="h-[130px] w-[290px] object-contain"
        priority
      />
    </div>

    {/* Slogan */}
    <h2 className="brand-heading text-5xl font-bold">
      Donate Blood.
      <span className="brand-accent block">
        Save Lives.
      </span>
    </h2>

    <p className="mt-5 text-gray-600">
      Connecting blood donors, hospitals and people in need.
    </p>

  </div>
</section>


      {/* Login section */}
      <section className="flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          <h2 className="brand-heading text-3xl font-bold">
            Welcome Back
          </h2>

          <p className="mt-2 text-gray-500">
            Sign in to your Pulse_care account.
          </p>

          <form className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                className="form-input"
              />
            </div>

        <div>
  <label htmlFor="password" className="mb-2 block text-sm font-medium">
    Password
  </label>

  <div className="relative">
    <input
      id="password"
      type={showPassword ? "text" : "password"}
      placeholder="Enter your password"
      required
      className="form-input pr-12"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
  </div>
</div>

            <div className="flex justify-end">
              <a href="#" className="brand-accent text-sm font-medium hover:underline">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn-primary">
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <a href="/register" className="brand-accent font-semibold hover:underline">
              Create an account
            </a>
          </p>
        </div>
      </section>

    </main>
  );
}
