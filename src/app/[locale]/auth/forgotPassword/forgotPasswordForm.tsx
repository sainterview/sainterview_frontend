import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DynamicLabelInput from "@/components/forms/DynamicLabelInput";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    email: "",
    otp: "",
    general: "",
  });
  const router = useRouter();

  const handleEmailSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setError({ email: "", otp: "", general: "" });
    if (email === "") {
      setError({ ...error, email: "Enter a valid email address" });
      return;
    }
    setLoading(true);
    setOtp("nice");
    setLoading(false);
  };

  const handleOtpSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setError({ email: "", otp: "", general: "" });
    if (otp === "") {
      setError({ ...error, otp: "Enter a valid OTP" });
      return;
    }
  };

  return (
    <div className="m-6 p-11 w-full md:min-w-[500px] rounded-md md:px-16 text-black px-8 mb-11">
      <div className="text-center">
        <h2 className="font-bold text-4xl md:text-[40px]">Hey There </h2>
        <p className="-ml-4">Please enter your details</p>
      </div>
      <div className="relative">
        <form>
          <DynamicLabelInput
            label="Email"
            value={email}
            onChange={setEmail}
            custom_error={error.email}
          />
          {otp ? (
            <DynamicLabelInput
              label="OTP"
              value={otp}
              onChange={setOtp}
              type="text"
              custom_error={error.otp}
            />
          ) : null}
        </form>
        <p className="mt-2 text-red-400">{error.general}</p>
        <div>
          {otp ? (
            <button
              type="submit"
              onClick={(e) => handleOtpSubmit(e)}
              disabled={loading}
              className={`block text-center font-semibold rounded-md w-full py-3 mt-6 ${
                loading
                  ? "bg-warmGray-800 text-gray-100"
                  : "bg-black text-white"
              }`}
            >
              Verify OTP
            </button>
          ) : (
            <button
              type="submit"
              onClick={(e) => handleEmailSubmit(e)}
              disabled={loading}
              className={`block text-center font-semibold rounded-md w-full py-3 mt-6 ${
                loading
                  ? "bg-warmGray-800 text-gray-100"
                  : "bg-black text-white"
              }`}
            >
              Send OTP
            </button>
          )}
        </div>
        <div className="mt-11">
          <p className=" text-center">
            Dont have an account?{" "}
            <Link href={"/auth/signup"} className="text-black underline">
              SignUp
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
