"use client";
import { Menu, Transition } from "@headlessui/react";
import { IconArrowWaveLeftDown } from "@tabler/icons-react";
import { Fragment, useEffect, useRef, useState, ChangeEvent } from "react";

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;
  id: string;
  type?: "outlined" | "filled";
  options: Option[];
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void;
}

const Select: React.FC<CustomSelectProps> = ({
  label,
  id,
  type = "outlined",
  options,
  defaultValue,
  onChange,
}) => {
  const links = [{ href: "/account-settings", label: "Account settings" }];
  return (
    <div className="w-full flex flex-col">
      <p className="my-1 text-gray-700 text-xl font-medium">{label}</p>
      <Menu as="div" className="relative inline-block text-left">
        <div>
          <Menu.Button
            className={`inline-flex w-full justify-between  rounded-md px-4 py-2 text-sm font-medium  hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75 ${
              type == "filled"
                ? "bg-black/20 text-white"
                : "text-black bg-transparent border border-gray-600"
            }`}
          >
            {label}
            <IconArrowWaveLeftDown
              className="-mr-1 ml-2 h-5 w-5 text-violet-200 hover:text-violet-100"
              aria-hidden="true"
            />
          </Menu.Button>
        </div>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute right-0 mt-2 left-0 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
            <div className="px-1 py-1 ">
              <Menu.Item>
                {({ active }) => (
                  <button
                    className={`${
                      active ? "bg-gray-500 text-white" : "text-gray-900"
                    } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                  >
                    Edit
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
};

export default Select;
