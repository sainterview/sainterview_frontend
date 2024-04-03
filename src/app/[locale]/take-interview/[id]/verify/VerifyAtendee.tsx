"use client";

import DynamicLabelInput from "@/components/forms/DynamicLabelInput";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/utils/config";
import axios, { AxiosResponse } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { use, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Props = {};

const SigninForm = (props: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({ email: "", password: "", general: "" });
  const router = useRouter();

  const pathname = usePathname();
  const segments = pathname.split("/");
  const id = segments.length >= 3 ? segments[3] : null;

  console.log("Current ID:", id);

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

    try {
      // Make a request to the /verify route
      const response: AxiosResponse = await axios.post(
        API_BASE_URL + `/interview/attend/${id}`,
        {
          email,
          password,
        },
      );
      console.log(response);
      // Check the response status
      if (response.status === 200) {
        // Assuming the token is present in the response data
        const token = response.data.token;

        localStorage.setItem("attendeeToken", token);
        console.log(response.data);
        // Redirect to the desired route
        router.push(`/take-interview/${id}/welcome`);
      } else {
        // Handle other status codes if needed
        setError({
          email: "",
          password: "",
          general: "Invalid credentials. Please try again.",
        });
      }
    } catch (error) {
      // Handle any network or other errors
      console.error("Error:", error);
      setError({
        email: "",
        password: "",
        general:
          "You Don't Have access to this Interview, PLease Contact your Manager.",
      });
    }
  };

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

        <p className="mt-2 text-red-400">{error.general}</p>
        <div>
          <button
            type="submit"
            className="block text-center bg-black text-white font-semibold rounded-md w-full py-3 mt-6"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default SigninForm;
