import React from "react";

type Props = {};

// Nested list structure for terms and conditions
const termsAndConditionsData = [
  {
    title: "ACCEPTANCE OF TERMS",
    content: `By accessing or using SaiInterview.com (referred to as "the Service"), you agree to comply with and be bound by these Terms and Conditions of Service ("Terms"). If you do not agree to these Terms, please do not use the Service.`,
  },
  {
    title: "DESCRIPTION OF SERVICE",
    content: `SaiInterview.com provides a comprehensive platform for job seekers and employers, offering a variety of services such as resume building, job postings, and interview preparation resources.`,
  },
  {
    title: "USER ACCOUNTS",
    content: `To access the full features of SaiInterview.com, users may be required to create an account. Users are responsible for maintaining the confidentiality of their account credentials and for all activities that occur under their account.`,
  },
  {
    title: "PAYMENT AND SUBSCRIPTIONS",
    content: `SaiInterview.com offers subscription plans with various features. Users agree to the payment terms, billing cycles, and cancellation policies as outlined in the pricing section of the platform.`,
  },
  {
    title: "USE OF THE SERVICE",
    content: `Users agree not to:\n
      - Violate any laws or regulations.\n
      - Infringe upon the intellectual property rights of others.\n
      - Transmit any harmful or malicious code.\n
      - Engage in any activity that disrupts or interferes with the Service.`,
  },
  {
    title: "INTELLECTUAL PROPERTY",
    content: `SaiInterview.com and its content are protected by intellectual property laws. Users agree not to reproduce, distribute, or create derivative works without explicit permission.`,
  },
  {
    title: "PRIVACY POLICY",
    content: `User privacy is important to us. Please refer to our Privacy Policy on SaiInterview.com to understand how we collect, use, and disclose user information.`,
  },
  {
    title: "DISCLAIMER OF WARRANTIES",
    content: `SaiInterview.com is provided "as is" without warranties of any kind. We do not guarantee the accuracy, completeness, or suitability of the content and disclaim all warranties.`,
  },
  {
    title: "LIMITATION OF LIABILITY",
    content: `To the extent permitted by law, SaiInterview.com shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with the use of the Service.`,
  },
  {
    title: "TERMINATION",
    content: `SaiInterview.com reserves the right to terminate or suspend user access to the Service at any time, without notice, for any reason.`,
  },
  {
    title: "CHANGES TO TERMS",
    content: `SaiInterview.com may update these Terms from time to time. Users are responsible for reviewing the Terms periodically for changes. Continued use of the Service constitutes acceptance of any modifications.`,
  },
  {
    title: "CONTACT INFORMATION",
    content: `If you have any questions about these Terms, please contact us at [Your Contact Information].`,
  },
  {
    title: "THANK YOU",
    content: `Thank you for choosing SaiInterview.com as your platform for career development and opportunities!`,
  },
];

const TermsAndConditions = (props: Props) => {
  return (
    <>
      <div className="w-full text-start mb-3 text-4xl font-bold text-black ">
        <h2 className="flex">Terms And Conditions</h2>
        <h3 className="text-xl text-gray-500 mt-5 font-light ml-4">
          Your Agreement
        </h3>
        <div className="w-full h-0.5 bg-gray-200 mx-4 my-3" />
      </div>
      <div className="max-h-[80%] overflow-y-scroll">
        <ul className="px-5 mb-36">
          {termsAndConditionsData.map((section, index) => (
            <li key={index}>
              <h3 className="text-xl font-bold text-gray-700">
                {section.title}
              </h3>
              <p className="text-gray-600">{section.content}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute bottom-0 left-0 right-0  flex justify-between px-8 bg-white py-5">
        <div className="inline-flex items-center ml-5">
          <label
            className="relative flex cursor-pointer items-center rounded-full p-3"
            htmlFor="checkbox"
            data-ripple-dark="true"
          >
            <input
              type="checkbox"
              className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-blue-gray-200 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-secondary checked:bg-secondary checked:before:bg-secondary hover:before:opacity-10"
              id="checkbox"
            />
            <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0 transition-opacity peer-checked:opacity-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                stroke="currentColor"
                stroke-width="1"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </div>
          </label>
          <label
            className="mt-px cursor-pointer select-none  text-gray-700 font-semibold underline "
            htmlFor="login"
          >
            By checking this, you agree that you have read ourterms and
            condition
          </label>
        </div>
        <button className="bg-black rounded-full text-white text-xl font-medium py-3 px-4 hover:bg-black/70">
          Save & Continue
        </button>
      </div>
    </>
  );
};

export default TermsAndConditions;
