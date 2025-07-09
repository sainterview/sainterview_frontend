"use client";
import React from "react";
import Image from "next/image";
import AvatarImg from "@/assets/images/avatar.png";
import Link from "next/link";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import axios from "axios";
import { useData } from "@/context/CreateInterviewContext";

type Props = {};

interface AvatarMap {
  id: number;
  name: string;
  thumbnail: string;
}

const ChooseAvatarModal = (props: Props) => {
  const { state, dispatch } = useData();
  const [selectedAvatar, setSelectedAvatar] = React.useState({
    id: state.avatar.id,
    url: state.avatar.thumbnailUrl,
  });
  const fetcher = (url: string) => axios.get(url).then((res) => res.data);
  const { data, error, isLoading } = useSWR<{ data: AvatarMap[] }>(
    `${API_BASE_URL}/avatar`,
    fetcher,
  );
  console.log("avatar loaded", data?.data);

  React.useEffect(() => {
    dispatch({
      type: "UPDATE_AVATAR",
      payload: { id: selectedAvatar.id, thumbnailUrl: selectedAvatar.url },
    });
  }, [selectedAvatar]);

  if (error) {
    throw new Error("Error fetching avatar data");
  }

  if (isLoading || !data) {
    return (
      <section className="bg-white ">
        <div className="container px-6 py-10 mx-auto animate-pulse">
          <h1 className="w-48 h-2 mx-auto bg-gray-200 rounded-lg  "></h1>

          <p className="w-64 h-2 mx-auto mt-4 bg-gray-200 rounded-lg  "></p>
          <p className="w-64 h-2 mx-auto mt-4 bg-gray-200 rounded-lg sm:w-80  "></p>

          <div className="grid grid-cols-1 gap-8 mt-8 xl:mt-12 xl:gap-12 sm:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3">
            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>

            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>

            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>

            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>

            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>

            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>

            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>

            <div className="w-full ">
              <div className="w-full h-64 bg-gray-300 rounded-lg   "></div>

              <h1 className="w-56 h-2 mt-4 bg-gray-200 rounded-lg  "></h1>
              <p className="w-24 h-2 mt-4 bg-gray-200 rounded-lg  "></p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="mb-24">
      <div className="w-full text-start mb-3 text-3xl font-bold text-black max-w-screen-xl mx-auto">
        <h2>Create a Job Interview</h2>
      </div>
      <h2 className="my-3 px-11 pl-0 text-2xl font-bold text-black/50 max-w-screen-xl mx-auto">
        Choose your avatar
      </h2>
      <div className="center flex-wrap gap-6 overflow-y-auto no-scrollbar px-11 max-w-screen-xl mx-auto">
        {data?.data?.map((item: AvatarMap) => (
          <button
            onClick={() =>
              setSelectedAvatar({ id: item.id, url: item.thumbnail })
            }
            key={item.id}
            className={`col-span-1 border-black/40  ${
              selectedAvatar.id == item.id
                ? "border-black bg-gray-400"
                : "border-dashed bg-gray-50"
            } border-2 rounded-2xl  flex items-center md:w-[260px] 2xl:w-[270px] hover:bg-gray-400 flex-col`}
          >
            <Image
              src={item?.thumbnail}
              layout="responsive"
              alt=""
              className="h-full"
              width={300}
              height={200}
              onError={(e) => {
                console.error(
                  "Avatar thumbnail failed to load:",
                  item?.thumbnail,
                );
                // Use a placeholder div instead of trying another image
                e.currentTarget.style.display = "none";
              }}
              onLoad={() => {
                console.log(
                  "Avatar thumbnail loaded successfully:",
                  item?.thumbnail,
                );
              }}
            />
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChooseAvatarModal;
