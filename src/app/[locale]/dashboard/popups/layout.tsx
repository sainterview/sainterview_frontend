import React from "react";
export default function RootLayout(props: any) {
  return (
    <>
      {props.children}
      {props.modal}
    </>
  );
}
