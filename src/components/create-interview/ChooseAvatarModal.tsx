"use client";
import React from "react";
import Image from "next/image";
import AvatarImg from "@/assets/images/avatar.png";
import Link from "next/link";

type Props = {};

const ChooseAvatarModal = (props: Props) => {
  const [selectedAvatar, setSelectedAvatar] = React.useState(1);

  const avatarList = [
    {
      id: 1,
      img: AvatarImg,
    },
    {
      id: 2,
      img: AvatarImg,
    },
    {
      id: 3,
      img: AvatarImg,
    },
    {
      id: 4,
      img: AvatarImg,
    },
    {
      id: 5,
      img: AvatarImg,
    },
    {
      id: 6,
      img: AvatarImg,
    },
  ];

  return (
    <div>
      <div className="w-full text-start mb-3 text-3xl font-bold text-black -mt-11">
        <h2 className="">Create a Job Interview</h2>
      </div>

      <h2 className="my-3 px-11  text-2xl font-bold text-black/50 max-w-screen-xl mx-auto">
        Choose your avatar
      </h2>

      <div className="flex items-center justify-center flex-wrap gap-6 overflow-y-scroll px-11 max-w-screen-xl mx-auto">
        {avatarList.map((item, index) => (
          <button
            onClick={() => setSelectedAvatar(item.id)}
            key={index}
            className={`col-span-1 border-black/40  ${
              selectedAvatar == item.id
                ? "border-black bg-gray-400"
                : "border-dashed bg-gray-50"
            } border-2 rounded-2xl  flex items-center md:w-[260px] 2xl:w-[270px] hover:bg-gray-400`}
          >
            <Image
              src={item.img}
              layout="responsive"
              alt=""
              className="h-full"
            />
          </button>
        ))}
      </div>
      <div className="flex justify-center items-center space-x-5 mt-12">
        <button className="border-gray-500 border text-black font-semibold text-xl rounded-full px-4 py-2">
          Back
        </button>
        <Link
          href="/dashboard/popups/add-participants"
          className="px-4 py-2 rounded-full text-white bg-black text-xl font-semibold"
        >
          Next
        </Link>
      </div>
    </div>
  );
};

export default ChooseAvatarModal;
