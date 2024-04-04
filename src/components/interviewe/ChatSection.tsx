import React from "react";
import Chat from "./Chat";

type Props = {
  questions: any[];
  currentQuestionIndex: number;
  recognizedText: string;
};

const ChatSection = (props: Props) => {
  const dummyData: {
    image: string;
    name: string;
    message: string;
    time: string;
  }[] = [
    {
      image:
        "https://images.unsplash.com/photo-1640891175384-e599abd85c6d?auto=format&fit=crop&q=60&w=500&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGFja2F0aG9ufGVufDB8fDB8fHww",
      name: "John Doe",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, voluptatibus.",
      time: "12:00",
    },
    {
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "John Doe",
      message:
        " Pricing does not reflect any promotional offers or reduced pricing for Microsoft Certified Trainers and Microsoft Partner Network program members. Pricing is subject to change without notice. Pricing does not include applicable taxes. Please confirm exact pricing with the exam provider before registering to take an exam.",
      time: "15:25",
    },
  ];

  return (
    <div className="bg-[#F3F3F3] w-full h-full">
      <div className="p-3">
        <h1 className="text-3xl font-bold">Message Box</h1>
        <div className="w-full h-[1px] bg-slate-900 mt-4"></div>
      </div>

      <div className="space-y-6 p-5">
        {props.questions[props.currentQuestionIndex] ? (
          <Chat
            message={props.questions[props.currentQuestionIndex].question ?? ""}
          />
        ) : (
          ""
        )}
        <Chat message={props?.recognizedText ?? ""} />
      </div>
    </div>
  );
};

export default ChatSection;
