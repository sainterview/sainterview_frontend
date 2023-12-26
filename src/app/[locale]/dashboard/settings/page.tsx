import Image from "next/image";
import { IconLogout, IconSettings } from "@tabler/icons-react";
import InputField from "@/components/custom/inputfield";

export default function Subscription() {
  return (
    <div className="grid grid-cols-6 gap-10 h-full p-5">
      <div className="grid grid-rows-4 col-span-2 gap-10">
        <div className="row-span-3 shadow-custom-md rounded-2xl p-6">
          <div className="w-64 h-64 rounded-full relative overflow-clip mx-auto">
            <Image
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2ZpbGV8ZW58MHwwfDB8fHww"
              layout="fill"
              alt="profile Pic"
              className="object-cover object-center rounded-full"
            />
          </div>
          <h3 className="font-semibold text-gray-500 text-4xl text-center my-3">
            Christo Paul
          </h3>
          <h4 className="font-semibold text-gray-500 text-xl text-center">
            Levantate Labs
          </h4>
          <div className="w-full flex justify-center items-center space-x-2">
            <button className="my-5 border border-black/60 px-4 py-2 mx-auto rounded-2xl hover:bg-gray-200">
              Change
            </button>
          </div>
        </div>
        <button className="row-span-1 shadow-custom-md rounded-2xl p-3 flex items-center justify-center ">
          <IconLogout size={50} className="text-gray-500" />
          <p className="text-2xl">Logout</p>
        </button>
      </div>
      <div className="shadow-custom-md col-span-4 rounded-2xl p-4">
        <h2 className="text-center my-3 text-3xl font-bold text-black">
          Profile Info
        </h2>
        <div className="grid grid-cols-2 px-6 gap-6">
          <InputField label="First Name" id="first_name" type="text" value="" />
          <InputField
            label="Mobile Number"
            id="first_name"
            type="text"
            value=""
          />
          <InputField label="Password" id="first_name" type="text" value="" />
        </div>
        <div className="w-full flex justify-center items-center space-x-2 align-end">
          <button className="my-5 border bg-black text-white px-4 py-2 mx-auto rounded-2xl hover:bg-gray-200 ">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
