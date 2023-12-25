import Image from "next/image";
import { Photo } from "@/utils/test";

export default function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <>
      <div className="mt-4 grid lg:grid-cols-2 gap-4 xl:gap-x-40 ">
        {/* Organisation Name Starts */}
        <div className="text-black text-xl">
          <label htmlFor="organisation_name" className="">
            Organisation Name
          </label>
          <input
            type="text"
            className="border border-gray-400 rounded-md px-2 py-3 min-h-8 mt-4 text-black w-full focus:outline-none focus:gray-blue-500 focus:ring focus:ring-blue-200"
            placeholder="Software Analyst"
          />
        </div>
        {/* Organisation Name Ends */}
        {/* Date of Formation Name Starts */}
        <div className="text-black text-xl">
          <label
            htmlFor="organisation_formation_date"
            className="text-black text-xl"
          >
            Date of Formation
          </label>
          <input
            type="date"
            className="border border-gray-400 rounded-md px-2 py-3 min-h-8 mt-4 text-black w-full focus:outline-none focus:gray-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>
        {/* Date of Formation Name Ends */}
        {/* Organisation Type Name Starts */}
        <div>
          <label htmlFor="department" className="block mt-4 text-black text-xl">
            Organisation Type
          </label>
          <select
            id="department"
            className="border border-gray-400 bg-transparent text-xl rounded-md px-2 py-3 min-h-8 mt-1 text-gray-400 w-full focus:outline-none focus:border-blue-500 focus:ring focus:ring-blue-200"
          >
            <option value="" disabled selected>
              Select a department
            </option>
            <option value="development">Development</option>
            <option value="design">Design</option>
            <option value="marketing">Marketing</option>
          </select>
        </div>
        {/* Organisation Type Name Ends */}
        {/* Number Of people Name Starts */}
        <div>
          <label
            htmlFor="number_of_employees"
            className="block mt-4 text-black text-xl"
          >
            Number of Employees
          </label>
          <select
            id="number_of_employees"
            className="border border-gray-400 bg-transparent text-xl rounded-md px-2 py-3 min-h-8 mt-1 text-gray-400 w-full focus:outline-none focus:border-blue-500 focus:ring focus:ring-blue-200"
          >
            <option value="" disabled selected>
              Select the number of employees
            </option>
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="51-100">51-100</option>
            <option value="101-500">101-500</option>
            <option value="501+">501+</option>
          </select>
        </div>
        {/* Number Of people Name ends */}
        {/* Organisation Country Name Starts */}
        <div>
          <label htmlFor="country" className="block mt-4 text-black text-xl">
            Country
          </label>
          <select
            id="country"
            className="border border-gray-400 bg-transparent text-xl rounded-md px-2 py-3 min-h-8 mt-1 text-gray-400 w-full focus:outline-none focus:border-blue-500 focus:ring focus:ring-blue-200"
          >
            <option value="" disabled selected>
              Select a country
            </option>
            <option value="india">India</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
          </select>
        </div>
        {/* Organisation Country Name Ends */}
        {/* Organisation City Name Starts */}
        <div>
          <label htmlFor="city" className="block mt-4 text-black text-xl">
            City
          </label>
          <input
            type="text"
            className="border border-gray-400 rounded-md px-2 py-3 min-h-8 mt-1 text-xl text-black w-full focus:outline-none focus:gray-blue-500 focus:ring focus:ring-blue-200"
            placeholder="New York"
          />
        </div>
        {/* Organisation City Name Ends */}
      </div>
    </>
  );
}
