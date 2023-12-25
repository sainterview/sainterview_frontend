"use client";
import React from "react";
import Select from "@/components/custom/select";

type Props = {};

const BasicDetailsModal = (props: Props) => {
  return (
    <div className="grid grid-cols-2">
      <Select
        id=""
        options={[{ value: "TEst", label: "TEst" }]}
        defaultValue=""
        onChange={() => {}}
        label="Choose"
      />
    </div>
  );
};

export default BasicDetailsModal;
