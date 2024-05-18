"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import InputField from "@/components/custom/inputfield";
import Link from "next/link";

type Props = {};

const PersonalInformation = (props: Props) => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSave = () => {
    // Perform validation if needed
    // Proceed with saving data or navigating to the next step
    router.push("/dashboard/interview");
  };

  return (
    <>
      <div className="w-full text-start mb-3 text-4xl font-bold text-black">
        <h2 className="flex">Create Your Profile</h2>
        <h3 className="text-xl text-gray-500 mt-5 font-light ml-4">
          Personal Information
        </h3>
        <div className="w-full h-0.5 bg-gray-200 mx-4 my-3" />
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-10 px-8">
        <div>
          <InputField
            label="Name"
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="John Doe"
          />

          <InputField
            label="Designation"
            id="designation"
            type="text"
            value={designation}
            onChange={(event) => setDesignation(event.target.value)}
            placeholder="Software Analyst"
          />
        </div>
        <div>
          <InputField
            label="Email Address"
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="john.doe@example.com"
          />
          <InputField
            label="Mobile"
            id="mobile"
            type="tel"
            value={mobile}
            onChange={(event) => setMobile(event.target.value)}
            placeholder="123-456-7890"
          />
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0  flex justify-end px-8">
        <button
          onClick={handleSave}
          className="bg-black rounded-full text-white text-xl font-medium py-3 px-4 hover:bg-black/70"
        >
          Save & Continue
        </button>
      </div>
    </>
  );
};

export default PersonalInformation;
