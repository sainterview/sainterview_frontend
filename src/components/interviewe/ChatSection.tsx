import React from "react";
import Chat from "./Chat";

type Props = {
  questions: any[];
  currentQuestionIndex: number;
  recognizedText: string;
};

const ChatSection = (props: Props) => {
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
        {/* <Chat
          message={props?.recognizedText ?? ""}
          title="Interviewee Response"
        /> */}
      </div>
    </div>
  );
};

export default ChatSection;
