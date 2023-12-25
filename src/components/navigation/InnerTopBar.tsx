import React from "react";

import Image from "next/image";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";

type Props = {};

const InnerTopBar = (props: Props) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex-1">
        <div className="flex space-x-3">
          <div className="relative w-2/4">
            <input
              type="text"
              className="w-full h-12 bg-[#E7E7E7] rounded-full p-4"
              placeholder="Search"
            />
            {/* <div className="absolute top-3 left-3 ">tes</div> */}
          </div>
          <div>
            <Link
              href={"/dashboard/popups/choose-interview-type"}
              className="px-3 py-2 bg-black font-semibold text-white rounded-full h-12 text-xl flex space-x-3 justify-center items-center"
            >
              <IconPlus />
              Create
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-[#E7E7E7] rounded-full p-4 py-2 flex items-center justify-center space-x-2">
        <div>
          <p className="text-gray-800 text-sm font-semibold">Christo Paul</p>
          <p className="text-gray-600 text-xs font-light">Organization</p>
        </div>
        <div className="w-12 h-12 overflow-hidden flex items-center rounded-full relative">
          <Image
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            layout="fill"
            alt="profile Pic"
          />
        </div>
      </div>
    </div>
  );
};

export default InnerTopBar;
