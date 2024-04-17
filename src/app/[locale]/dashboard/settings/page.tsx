"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { IconLogout, IconSettings } from "@tabler/icons-react";
import InputField from "@/components/custom/inputfield";
import axios from "axios";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";

export default function Subscription() {
  const [firstName, setFirstName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [profilePicUrl, setProfilePicUrl] = useState("");

  const fetcher = async (url: any) => {
    const token = localStorage.getItem("jwtToken");
    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {
          Authorization: `Bearer `,
        };

    const res = await axios.get(url, { headers });
    return res.data;
  };
  const { data, error, isLoading } = useSWR(
    `${API_BASE_URL}/organization`,
    fetcher,
  );

  if (isLoading) {
    return <FullScreenLoader />;
  }

  const handleFileChange = (e: any) => {
    setSelectedFile(e.target.files[0]); // Set the selected file when a new file is chosen
  };

  console.log(data);

  useEffect(() => {
    if (data.data.profile_pic) {
      setProfilePicUrl(data.data.profile_pic);
    }
  }, []);

  const handleSave = async () => {
    try {
      const formData = new FormData();
      if (selectedFile) {
        formData.append("profile_pic", selectedFile);
      } // Append the selected file to form data

      const response = await axios.post(
        `${API_BASE_URL}/organization/profile`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
          },
        },
      );

      // Assuming the response contains the URL of the uploaded image
      setProfilePicUrl(response.data.profile_pic);

      // Additional logic for saving other profile information can be added here

      console.log("Profile pic uploaded successfully");
    } catch (error) {
      console.error("Error uploading profile pic:", error);
    }
  };

  return (
    <div className="grid grid-cols-6 gap-5 w-full h-full p-5">
      <div className="col-span-6 h-full xl:col-span-2">
        <div className="col-span-2 shadow-custom-md rounded-2xl p-6 h-full">
          <div className="w-64 h-64 rounded-full relative overflow-clip mx-auto">
            <Image
              src={
                profilePicUrl ||
                "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
              }
              layout="fill"
              alt="profile Pic"
              className="object-cover object-center rounded-full"
            />
          </div>
          <h3 className="font-semibold text-gray-500 text-wrap w-full text-lg md:text-xl lg:text-3xl xl:text-2xl text-center my-3">
            {data.data.email}
          </h3>
          <h4 className="font-semibold w-full text-gray-500 text-xl text-center capitalize">
            {data.data.name}
          </h4>
          <div className="w-full flex justify-center items-center space-x-2">
            <input type="file" onChange={handleFileChange} />
            <button
              className="my-5 border border-black/60 px-4 py-2 mx-auto rounded-2xl hover:bg-gray-200"
              onClick={handleSave}
            >
              Change
            </button>
          </div>
        </div>
      </div>
      <div className="shadow-custom-md col-span-6 xl:col-span-4 rounded-2xl p-4">
        <h2 className="text-center my-3 text-3xl font-bold text-black">
          Profile Info
        </h2>
        <div className="grid grid-col-1 lg:grid-cols-2 px-6 gap-6">
          <InputField
            label="First Name"
            id="first_name"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <InputField
            label="Mobile Number"
            id="mobile_number"
            type="text"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
          />
          <InputField
            label="Password"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="w-full flex justify-center items-center space-x-2 align-end">
          <button
            className="my-5 border bg-black text-white px-4 py-2 mx-auto rounded-2xl hover:bg-gray-200"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
