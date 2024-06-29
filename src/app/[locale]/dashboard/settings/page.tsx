"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { IconLogout, IconSettings } from "@tabler/icons-react";
import InputField from "@/components/custom/inputfield";
import axios from "axios";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import Spinner from "@/components/custom/spinner";

export default function Subscription() {
  const [firstName, setFirstName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [profilePicUrl, setProfilePicUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);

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

  const { data, error, isLoading, mutate } = useSWR(
    `${API_BASE_URL}/organization`,
    fetcher,
  );

  useEffect(() => {
    if (data && data.data) {
      setProfilePicUrl(data.data.profile_pic || "");
    }
  }, [data]);
  if (isLoading) {
    return <FullScreenLoader />;
  }
  if (error) {
    return <div>is error loading</div>;
  }

  const handleFileChange = (e: any) => {
    setSelectedFile(e.target.files[0]);
  };
  const handleSave = async () => {
    try {
      setIsUploading(true);
      const formData = new FormData();
      if (selectedFile) {
        formData.append("profile_pic", selectedFile);
      }
      await axios.post(`${API_BASE_URL}/organization/profile`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
        },
      });
      mutate();
      setIsUploading(false);
    } catch (error) {
      setIsUploading(false);
      console.log(error);
    }
  };

  return (
    <div className="grid grid-cols-6 gap-5 w-full h-full p-5">
      {isUploading && (
        <div className="fixed top-0 left-0 right-0 bottom-0 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="bg-white p-8 rounded-lg shadow-lg flex gap-10 items-center justify-center ">
            <Spinner h="10" w="10" />
            <p className="text-center text-gray-600">Updating Details ...</p>
          </div>
        </div>
      )}
      <div className="col-span-6 h-full xl:col-span-2">
        <div className="col-span-2 shadow-custom-md rounded-2xl p-6 h-full">
          <div className="w-64 h-64 rounded-full relative overflow-clip mx-auto">
            <Image
              src={
                profilePicUrl
                  ? profilePicUrl
                  : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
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
