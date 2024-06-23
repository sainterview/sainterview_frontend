import { transformString } from "@/utils/textFormate";
import React, { ChangeEvent } from "react";

interface InputFieldProps {
  label: string;
  id: string;
  type?:
    | "text"
    | "password"
    | "email"
    | "number"
    | "tel"
    | "url"
    | "date"
    | "time"
    | "datetime-local"
    | "month"
    | "week"
    | "search"
    | "color";
  placeholder?: string;
  value?: string | number;
  required?: boolean;
  disabled?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  type,
  placeholder,
  value,
  required,
  disabled = false,
  onChange,
}) => {
  return (
    <div className="text-black my-2">
      <label htmlFor={id} className="my-2 text-gray-700 text-xl font-medium">
        {transformString(label)}
        {required && <span className="text-red-500 text-2xl">&#42;</span>}
      </label>
      {type === "tel" ? (
        <input
          type="tel"
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          className="border border-black/10 rounded-md px-2 py-3 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
          placeholder={placeholder}
          required={required}
          disabled={disabled}
        />
      ) : (
        <input
          type={type}
          id={id}
          name={id}
          value={disabled && value ? transformString(value) : value}
          onChange={onChange}
          className="border border-black/10 rounded-md px-2 py-3   text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
          placeholder={placeholder}
          required={required}
          disabled={disabled}
        />
      )}
    </div>
  );
};

export default InputField;
