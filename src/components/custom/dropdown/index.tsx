import React, { Fragment, useEffect, useState } from "react";
import { Menu, Transition } from "@headlessui/react";
import { IconArrowBadgeUpFilled } from "@tabler/icons-react";
import { transformString } from "@/utils/textFormate";

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;

  variant?: "outlined" | "filled";

  type?: string;

  placeholder?: string;

  options: Option[];

  onStateChange: (selectedValue: string) => void;

  required?: boolean;
}

const Dropdown: React.FC<CustomSelectProps> = ({
  label,
  variant = "outlined",
  type = "text",
  placeholder,
  options,
  required,
  onStateChange,
}) => {
  useEffect(() => {
    if (options) {
      onStateChange(options[0].value);
    }
  }, []);
  const [other, setOther] = useState(false);
  const [displayLabel, setdisplayLabel] = useState(options[0].value);
  return (
    <div className="w-full flex flex-col">
      {/* Label for the select input */}
      <p className="my-1 text-gray-700 text-xl font-medium">
        {transformString(label)}
        {required && <span className="text-red-500 text-2xl">&#42;</span>}
      </p>

      {/* Headless UI Menu component */}
      <Menu as="div" className="relative inline-block text-left">
        <div>
          {/* Button to trigger the menu */}
          <Menu.Button
            className={`inline-flex w-full justify-between rounded-md px-4 py-3 text-sm font-medium hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75 ${
              variant === "filled"
                ? "bg-black/20 text-white"
                : "text-black bg-transparent border border-black/10"
            }`}
          >
            <span className="capitalize">
              {displayLabel
                ? displayLabel.charAt(0).toUpperCase() +
                  displayLabel.slice(1).replaceAll("_", " ")
                : ""}
            </span>

            <IconArrowBadgeUpFilled
              className="-mr-1 ml-2 h-5 w-5 text-gray-400 rotate-180"
              aria-hidden="true"
            />
          </Menu.Button>
        </div>

        {/* Transition animation for the menu items */}
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          {/* Menu items */}
          <Menu.Items className="absolute right-0 mt-2 z-50 left-0 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none max-h-48 overflow-y-scroll">
            {options.map((option) => (
              <Menu.Item key={option.value}>
                {({ active }) => (
                  <button
                    className={`${
                      active ? "bg-gray-500 text-white" : "text-gray-900"
                    } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                    onClick={() => {
                      if (option.value === "other") {
                        setOther(true);
                        setdisplayLabel("other");
                      } else {
                        setdisplayLabel(option.value);
                        onStateChange && onStateChange(option.value);
                        setOther(false);
                      }
                    }}
                  >
                    {option.label}
                  </button>
                )}
              </Menu.Item>
            ))}
          </Menu.Items>
        </Transition>
      </Menu>
      <div className="mt-3">
        {other && (
          <input
            type={type}
            onChange={(e) => {
              onStateChange && onStateChange(e.target.value);
            }}
            placeholder={placeholder}
            className="border border-black/10 rounded-md px-2 py-3   text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
          />
        )}
      </div>
    </div>
  );
};

export default Dropdown;
