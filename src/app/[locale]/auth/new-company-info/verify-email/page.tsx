"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, useEffect, useRef } from "react";

interface VerifyOTPProps {}
const VerifyOTP: React.FC<VerifyOTPProps> = () => {
  const [otp, setOtp] = React.useState<string[]>(["", "", "", ""]);
  const [error, setError] = React.useState<string | null>(null);
  const { state, verifyOTP } = useAuth();
  const router = useRouter();

  // Function for handling digit validation
  const digitValidate = (event: ChangeEvent<HTMLInputElement>) => {
    event.target.value = event.target.value.replace(/[^0-9]/g, "");
  };
  const tabChange = (
    currentTabIndex: number,
    inputs: (HTMLInputElement | null)[],
    e: React.KeyboardEvent,
  ) => {
    // check for backspace
    if (e.key === "Backspace") {
      if (currentTabIndex === 1) {
        inputs[0]?.focus();
      } else {
        inputs[currentTabIndex - 2]?.focus();
      }
    } else {
      if (currentTabIndex === 4) {
        inputs[3]?.blur();
      } else {
        inputs[currentTabIndex - 1]?.blur();
        inputs[currentTabIndex]?.focus();
      }
    }
  };

  // Use a ref to store the input elements
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const getOTP = () => {
    setOtp((prevOtp) => {
      return inputRefs.current.map((input) => input?.value || ""); // Use an empty string if the input is null
    });
  };

  const handleVerify = async (e: React.MouseEvent<HTMLButtonElement>) => {
    setError(null);
    e.preventDefault();
    getOTP();
    if (otp.join("") === "") {
      setError("Please enter a valid OTP");
      return;
    }
    if (otp.join("").length < 4) {
      setError("Please enter a valid OTP");
      return;
    }
    const sucess = await verifyOTP(otp.join(""));
    console.log(sucess);
    if (sucess) {
    }
  };

  useEffect(() => {
    if (state.error) {
      setError(state.error);
      inputRefs.current[0]?.focus();
      // clear all inputs in the inputRefs
      inputRefs.current.forEach((input) => {
        input!.value = "";
      });
    }

    if (state.loggedIn) {
      router.push("/auth/new-company-info/organisation-information");
    }
  }, [state]);

  return (
    <>
      <div className="w-full text-start mb-3 text-4xl font-bold text-black ">
        <h2 className="flex">Verify Email</h2>
        <h3 className="text-xl text-gray-500 mt-5 font-light ml-4"></h3>
        <div className="w-full h-0.5 bg-gray-200 mx-4 my-3" />
      </div>

      <div className="flex items-center justify-center py-11 flex-col min-h-[50vh]">
        <p className="text-gray-800 text-3xl font-semibold">See You Inside</p>
        <p className="text-gray-600">
          Enter the 4 digit code sent to your email address
        </p>

        <form className="mt-5 flex gap-8">
          {[1, 2, 3, 4].map((index) => (
            <input
              key={index}
              className="border border-black/80 rounded-md px-2 py-3 text-black focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200 w-20"
              type="text"
              onInput={digitValidate}
              onKeyUp={(e) => tabChange(index, inputRefs.current, e)}
              maxLength={1}
              ref={(el) => (inputRefs.current[index - 1] = el)}
            />
          ))}
        </form>
        <p className="text-gray-600 text-sm mt-1">
          Didn&apos;t receive the code?{" "}
          <span className="text-primary cursor-pointer">Resend</span>
        </p>
        <p className="text-sm text-red-600 mt-3">{error}</p>
      </div>

      <div className="flex justify-center">
        <button
          className="bg-primary text-white rounded-md px-5 py-3 text-center font-semibold"
          onClick={(e) => handleVerify(e)}
        >
          Verify Account
        </button>
      </div>
    </>
  );
};

export default VerifyOTP;
