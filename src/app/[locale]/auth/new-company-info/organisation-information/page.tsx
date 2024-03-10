"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import InputField from "@/components/custom/inputfield";
import Dropdown from "@/components/custom/dropdown";
import { useAuth } from "@/context/AuthContext";

type Props = {};

const organizationTypes = [
  { value: "soleProprietorship", label: "Sole Proprietorship" },
  { value: "partnership", label: "Partnership" },
  { value: "llc", label: "Limited Liability Company (LLC)" },
  { value: "corporation", label: "Corporation" },
  { value: "publicCorporation", label: "Public Corporation" },
  { value: "privateCorporation", label: "Private Corporation" },
  { value: "nonprofit", label: "Nonprofit Organization" },
  { value: "cooperative", label: "Cooperative" },
  { value: "lp", label: "Limited Partnership (LP)" },
  { value: "llp", label: "Limited Liability Partnership (LLP)" },
  { value: "pc", label: "Professional Corporation (PC)" },
  { value: "sCorporation", label: "S Corporation" },
  { value: "cic", label: "Community Interest Company (CIC)" },
  { value: "socialEnterprise", label: "Social Enterprise" },
  { value: "governmentAgency", label: "Government Agency" },
  { value: "educationalInstitution", label: "Educational Institution" },
  { value: "other", label: "Other" },
];

const employeeOptions = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "51-100", label: "51-100 employees" },
  { value: "101-500", label: "101-500 employees" },
  { value: "501-1000", label: "501-1000 employees" },
  { value: "1001-5000", label: "1001-5000 employees" },
  { value: "5001-10000", label: "5001-10000 employees" },
  { value: "10001+", label: "More than 10000 employees" },
];

const OrganisationInformation = (props: Props) => {
  const [organizationType, setOrganizationType] = React.useState<string>(
    "Sole Proprietorship",
  );
  const [employeeCount, setEmployeeCount] =
    React.useState<string>("1-10 employees");
  const [address, setAddress] = React.useState<string>("");
  const [dateOfFormation, setDateOfFormation] = React.useState<string>("");
  const [name, setName] = React.useState<string>("");
  const [error, setError] = React.useState("");
  const router = useRouter();
  const { state, updateCompanyInfo } = useAuth();
  const handleBack = () => router.back();
  const handleSave = () => {
    setError("");
    // validate data
    if (name === "") {
      setError("Please enter a valid name");
      return;
    }
    if (address === "") {
      setError("Please enter a valid address");
      return;
    }
    if (dateOfFormation === "") {
      setError("Please enter a valid date");
      return;
    }
    updateCompanyInfo(
      name,
      organizationType,
      dateOfFormation,
      employeeCount,
      address,
    );
  };

  useEffect(() => {
    if (state.loggedIn) {
      router.push("/auth/new-company-info/personal-information");
    }
  }, [state]);

  return (
    <>
      <div className="w-full text-start mb-3 text-4xl font-bold text-black">
        <h2 className="flex">Create You Profile</h2>
        <h3 className="text-xl text-gray-500 mt-5 font-light ml-4">
          Organisation information
        </h3>
        <div className="w-full h-0.5 bg-gray-200 mx-4 my-3" />
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-10 px-8">
        <div>
          <InputField
            label="Organisation Name"
            id="designation"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Levantate Labs Pvt Ltd"
          />
          <Dropdown
            options={organizationTypes}
            defaultValue={organizationType}
            onStateChange={(value) => setOrganizationType(value)}
            label="Organisation Type"
          />
          <div className="mt-4">
            <label className="my-2 text-gray-700 text-xl font-medium'">
              Address
            </label>
            <textarea
              id="description"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              className="border border-black/10 rounded-md px-2 py-3 h-32  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
        </div>
        <div>
          <InputField
            label="Date Of Formation"
            id="formation_date"
            type="date"
            value={dateOfFormation}
            onChange={(event) => setDateOfFormation(event.target.value)}
            placeholder="Software Analyst"
          />
          <Dropdown
            options={employeeOptions}
            defaultValue={employeeCount}
            onStateChange={(value) => setEmployeeCount(value)}
            label="No Of Employees"
          />
        </div>
      </div>

      <div className="text-center mt-5 text-red-600">{error}</div>

      <div className="absolute bottom-8 left-0 right-0  flex justify-end px-8">
        <button
          className="bg-black rounded-full text-white text-xl font-medium py-3 px-4 hover:bg-black/70"
          onClick={handleSave}
        >
          Save & Continue
        </button>
      </div>
    </>
  );
};

export default OrganisationInformation;
