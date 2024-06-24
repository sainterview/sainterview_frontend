"use client";

import DynamicLabelInput from "@/components/forms/DynamicLabelInput";
import axios from "axios";
import Link from "next/link";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";
import { AiOutlineGoogle, AiFillApple } from "react-icons/ai";
import { BsFillPersonFill } from "react-icons/bs";
import { HiUserGroup } from "react-icons/hi";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

type Props = {};

const SignupForm = (props: Props) => {
  const [UserName, setUserName] = useState("");
  const [selectedOption, setSelectedOption] = useState("Personal");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [t_c, setT_c] = useState(false);
  const { state, signup } = useAuth();
  const router = useRouter();

  const [error, setError] = useState({
    UserName: "",
    email: "",
    password: "",
    t_c: "",
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError({ UserName: "", email: "", password: "", t_c: "" });

    if (UserName === "") {
      setError((prevError) => ({
        ...prevError,
        UserName: "Please enter your username",
      }));
      return;
    }
    if (email === "") {
      setError((prevError) => ({
        ...prevError,
        email: "Please enter your email",
      }));
      return;
    }
    if (password === "") {
      setError((prevError) => ({
        ...prevError,
        password: "Please enter your password",
      }));
      return;
    }
    // reGex to check if password is strong
    if (password.length < 8) {
      setError((prevError) => ({
        ...prevError,
        password: "Password must be at least 8 characters long",
      }));
      return;
    }
    if (!password.match(/[a-z]/g)) {
      setError((prevError) => ({
        ...prevError,
        password: "Password must contain at least one lowercase letter",
      }));
      return;
    }
    if (!password.match(/[A-Z]/g)) {
      setError((prevError) => ({
        ...prevError,
        password: "Password must contain at least one uppercase letter",
      }));
      return;
    }
    if (!password.match(/[0-9]/g)) {
      setError((prevError) => ({
        ...prevError,
        password: "Password must contain at least one number",
      }));
      return;
    }
    if (!password.match(/[^a-zA-Z\d]/g)) {
      setError((prevError) => ({
        ...prevError,
        password: "Password must contain at least one special character",
      }));
      return;
    }
    if (!t_c) {
      setError((prevError) => ({
        ...prevError,
        t_c: "Please accept the terms and conditions",
      }));
      return;
    }
    signup(UserName, password, email, selectedOption);
  }

  useEffect(() => {
    if (state.error?.toLowerCase().includes("username")) {
      setError({ ...error, UserName: state.error });
    }
    if (state.error?.toLowerCase().includes("email")) {
      setError({ ...error, email: state.error });
    }
    if (state.error?.toLowerCase().includes("password")) {
      setError({ ...error, password: state.error });
    }
    if (state.personalEmail) {
      router.push("/auth/new-company-info/organisation-information");
    }
  });

  return (
    <div className=" m-6 p-11  w-full md:min-w-[500px] rounded-md md:px-16 text-black px-8 mb-11 ">
      <div className="text-center">
        <h2 className=" font-bold  text-4xl md:text-[40px]">Hey There </h2>
        <p className=" -ml-4">Please enter your details</p>
      </div>
      <form className="relative" onSubmit={(e) => handleSubmit(e)}>
        <DynamicLabelInput
          label="Username"
          value={UserName}
          onChange={setUserName}
          custom_error={error.UserName}
        />
        <div className="flex gap-3 md:gap-10 mt-4 justify-between px-2">
          <div className="inline-flex items-center justify-start -ml-5">
            <label
              className="relative flex cursor-pointer items-center rounded-full p-3"
              htmlFor="html"
              data-ripple-dark="true"
            >
              <input
                name="Personal"
                value="Personal"
                checked={selectedOption === "Personal"}
                onChange={(e) => setSelectedOption(e.target.value)}
                type="radio"
                className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-blue-gray-200 text-secondary transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-none checked:before:bg-secondary hover:before:opacity-10"
              />
              <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-secondary opacity-0 transition-opacity peer-checked:opacity-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <circle data-name="ellipse" cx="8" cy="8" r="8"></circle>
                </svg>
              </div>
            </label>
            <label
              className="mt-px cursor-pointer select-none font-light text-black flex items-center justify-center  "
              htmlFor="Personal"
            >
              <BsFillPersonFill className="md:text-xl mr-2 text-black" />{" "}
              Personal <span className="hidden md:block ml-1">Use</span>
            </label>
          </div>
          <div className="inline-flex items-center justify-start">
            <label
              className="relative flex cursor-pointer items-center rounded-full p-3"
              htmlFor="react"
              data-ripple-dark="true"
            >
              <input
                name="Organization"
                value="Organization"
                checked={selectedOption === "Organization"}
                onChange={(e) => setSelectedOption(e.target.value)}
                type="radio"
                className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-blue-gray-200 text-secondary transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-none checked:before:bg-secondary hover:before:opacity-10"
              />
              <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-secondary opacity-0 transition-opacity peer-checked:opacity-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <circle data-name="ellipse" cx="8" cy="8" r="8"></circle>
                </svg>
              </div>
            </label>
            <label
              className="mt-px cursor-pointer select-none font-light text-black flex items-center"
              htmlFor="Organization"
            >
              <HiUserGroup className="text-xl mr-2 text-black w-5" />{" "}
              Organization <span className="hidden md:block ml-1">Use</span>
            </label>
          </div>
        </div>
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
        <div className="inline-flex items-center -m-4">
          <label
            className="relative flex cursor-pointer items-center rounded-full p-3"
            htmlFor="checkbox"
            data-ripple-dark="true"
          >
            <input
              type="checkbox"
              className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-blue-gray-200 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-secondary checked:bg-secondary checked:before:bg-secondary hover:before:opacity-10"
              id="checkbox"
              onClick={() => setT_c(!t_c)}
            />
            <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0 transition-opacity peer-checked:opacity-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                stroke="currentColor"
                stroke-width="1"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </div>
          </label>
          <label
            className="mt-px cursor-pointer select-none font-light text-black text-sm"
            htmlFor="login"
          >
            By checking this, you agree that you have read our{" "}
            <a href="#" className="text-secondary underline">
              {" "}
              terms and condition <br />
            </a>
            <p className="text-red-600">{error.t_c}</p>
          </label>
        </div>

        <div>
          <button
            type="submit"
            className="block text-center bg-black text-white font-semibold rounded-md w-full py-3 mt-6 "
          >
            Sign Up
          </button>
        </div>
        {/* <div className="flex justify-between gap-2">
          <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1">
            <AiOutlineGoogle className="text-3xl" /> Sign Up With Google
          </button>
          <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1">
            <AiFillApple className="text-3xl" /> Sign Up With Apple
          </button>
        </div> */}
        <div className="mt-11">
          <p className=" text-center">
            Already have an account?{" "}
            <Link href={"/auth/login"} className="text-black underline">
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;
