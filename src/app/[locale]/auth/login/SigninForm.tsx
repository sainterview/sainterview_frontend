"use client";

import DynamicLabelInput from "@/components/forms/DynamicLabelInput";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { error } from "console";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { use, useEffect, useState } from "react";
import { AiOutlineGoogle, AiFillApple } from "react-icons/ai";

type Props = {};

const SigninForm = (props: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({ email: "", password: "", general: "" });
  const { state, login } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError({ email: "", password: "", general: "" });
    if (email === "" || password === "") {
      setError({
        email: "Please enter your email",
        password: "Please enter your password",
        general: "",
      });
      return;
    }
    console.log("submitting");
    login(email, password);
    setLoading(true);
  };
  useEffect(() => {
    if (state.error) {
      if (state.error.toLowerCase().includes("password")) {
        setError({ ...error, password: state.error });
      } else if (state.error.toLowerCase().includes("email")) {
        setError({ ...error, email: state.error });
      } else {
        setError({ ...error, general: state.error });
      }
    }
    if (state.loggedIn) {
      router.push("/dashboard");
      setLoading(false);
    }
  }, [state]);

  return (
    <div className=" m-6 p-11  w-full md:min-w-[500px] rounded-md md:px-16 text-black px-8 mb-11 ">
      <div className="text-center">
        <h2 className=" font-bold  text-4xl md:text-[40px]">Hey There 👋</h2>
        <p className=" -ml-4">Please enter your details</p>
      </div>
      <form className="relative" onSubmit={handleSubmit}>
        <DynamicLabelInput
          label="Email"
          value={email}
          onChange={setEmail}
          custom_error={error.email}
        />
        <DynamicLabelInput
          label="Password"
          value={password}
          onChange={setPassword}
          type="password"
          custom_error={error.password}
        />
        <Link href={""} className="underline">
          Forgot password?
        </Link>
        <p className="mt-2 text-red-400">{error.general}</p>
        <div>
          <button
            type="submit"
            disabled={loading}
            className={`block text-center font-semibold rounded-md w-full py-3 mt-6 ${
              loading ? "bg-warmGray-800 text-gray-100" : "bg-black text-white"
            }`}
          >
            Login
          </button>
        </div>
        <div className="flex justify-between gap-2">
          <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1">
            <AiOutlineGoogle className="text-3xl" /> Sign Up With Google
          </button>
          <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1">
            <AiFillApple className="text-3xl" /> Sign Up With Apple
          </button>
        </div>
        <div className="mt-11">
          <p className=" text-center">
            Dont have an account?{" "}
            <Link href={"/auth/signup"} className="text-black underline">
              SignUp
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SigninForm;
