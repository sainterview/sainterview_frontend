"use client";
import React from "react";
import { useRouter } from "next/navigation";

type Props = {};

const Page = (props: Props) => {
  const router = useRouter();
  router.push("/dashboard/reports");
  return <div></div>;
};

export default Page;
