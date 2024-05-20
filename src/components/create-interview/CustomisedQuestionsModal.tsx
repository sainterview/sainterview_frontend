"use client";
import React, { useState, useRef } from "react";
import CustomFileUpload from "../custom/fileUpload";
import InputField from "../custom/inputfield";
import {
  IconArrowNarrowRight,
  IconArrowNarrowLeft,
  IconTrash,
} from "@tabler/icons-react";
import Link from "next/link";
import { useData } from "@/context/CreateInterviewContext";

type Question = {
  question: string;
  answer: string;
};

const CustomisedQuestionsModal: React.FC = () => {
  const { state, dispatch } = useData();
  const [fileBlob, setFileBlob] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>(
    state.customQuestions.customQuestionsList,
  );
  const [generated_questions_count, setGeneratedQuestionsCount] =
    useState<number>(0);
  const [isNewQuestionAdded, setIsNewQuestionAdded] = useState(false);
  const [queAns, setQueAns] = useState<Question>({
    question: "",
    answer: "",
  });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleFileChange = (file: File) => {
    setFileBlob(URL.createObjectURL(file));
  };

  const addQuestion = () => {
    // Check for empty fields before adding the question
    if (!queAns.answer || !queAns.question) {
      alert("Please fill out both question and answer fields before adding.");
      return;
    }
    // Check if the question is already in the list
    const isQuestionDuplicate = questions.some(
      (q) => q.question.toLowerCase() === queAns.question.toLowerCase(),
    );
    if (isQuestionDuplicate) {
      alert(
        "This question already exists in the list. Please enter a different question.",
      );
      return;
    }

    // Add the question to the list
    setQuestions([
      ...questions,
      { question: queAns.question, answer: queAns.answer },
    ]);
    const updatedQuestions = [
      { question: queAns.question, answer: queAns.answer },
    ];

    dispatch({
      type: "UPDATE_CUSTOM_QUESTIONS",
      payload: {
        questions: updatedQuestions,
        generated_questions_count: generated_questions_count,
      },
    });

    setQueAns({
      answer: "",
      question: "",
    });
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex !== 0) {
      setCurrentQuestionIndex((prevIndex) => prevIndex - 1);
      setQueAns({
        question: questions[currentQuestionIndex - 1].question,
        answer: questions[currentQuestionIndex - 1].answer,
      });
    }
  };

  const handleGenratedQuestinCount = (value: number) => {
    setGeneratedQuestionsCount(value);
    const updatedQuestions = [
      { question: queAns.question, answer: queAns.answer },
    ];
    dispatch({
      type: "UPDATE_CUSTOM_QUESTIONS",
      payload: {
        questions: updatedQuestions,
        generated_questions_count: generated_questions_count,
      },
    });
  };
  const handleNextQuestion = () => {
    if (currentQuestionIndex === questions.length - 1 && !isNewQuestionAdded) {
      // Add a new question to the questions array
      const newQuestion = {
        question: "New Question",
        answer: "New Answer",
      };
      setQuestions((prevQuestions) => [...prevQuestions, newQuestion]);
      setIsNewQuestionAdded(true); // Set the flag to true
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setQueAns({
        question: questions[currentQuestionIndex + 1].question,
        answer: questions[currentQuestionIndex + 1].answer,
      });
    }
  };

  const handleDeleteQuestion = () => {
    const updatedQuestions = [...questions];
    updatedQuestions.splice(currentQuestionIndex, 1);
    setQuestions(updatedQuestions);

    setCurrentQuestionIndex((prevIndex) =>
      Math.min(updatedQuestions.length - 1, prevIndex),
    );
  };

  return (
    <div>
      <div className="w-full text-start mb-3 text-3xl font-bold flex items-center gap-5 justify-start text-black max-w-screen-xl mx-auto">
        <h2 className="flex">Create a Job Interview</h2>
        <span className="center text-lg text-red-600">
          &#42; Mandatory fields
        </span>
      </div>
      <div className="col-span-2 shadow-custom-md mx-4 rounded-2xl p-4 mb-32">
        {/* <div className="flex space-x-3 px-8 flex-wrap items-center justify-center md:justify-start">
          <div>
            <p className="text-gray-600 font-semibold text-xl">
              Check Cultural Fit
            </p>
            <CustomFileUpload
              fileBlob={null}
              width={36}
              height={22}
              onFileChange={handleFileChange}
            />
          </div>
          <div>
            <p className="text-gray-600 font-semibold text-xl">Upload JD</p>
            <CustomFileUpload
              fileBlob={null}
              width={36}
              height={22}
              onFileChange={handleFileChange}
            />
          </div>
        </div> */}
        <div className="col-span-2 text-start mt-5">
          <h3 className="my-1 text-gray-700 text-xl font-medium">
            Ai Generated Questions
          </h3>
        </div>
        <InputField
          label="Question Count"
          id="question"
          type="number"
          required
          value={generated_questions_count}
          onChange={(e) => handleGenratedQuestinCount(parseInt(e.target.value))}
          placeholder="Enter the Count here"
        />

        <div className="col-span-2 text-start mt-5">
          <h3 className="my-1 text-gray-700 text-xl font-medium">
            Customized Questions
          </h3>
        </div>

        <InputField
          label="Question"
          id="question"
          type="text"
          value={queAns.question}
          onChange={(e) => setQueAns({ ...queAns, question: e.target.value })}
          placeholder="Type Your Question Here"
        />

        <div>
          <label className="my-2 text-gray-700 text-xl font-medium">
            Answer
          </label>
          <textarea
            id="description"
            className="border border-black/10 rounded-md px-2 py-3 h-32 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={queAns.answer}
            onChange={(e) => setQueAns({ ...queAns, answer: e.target.value })}
          />
        </div>

        <div className="w-full flex justify-between items-center px-6 my-3  md:flex-row flex-col-reverse space-y-6 md:space-y-0">
          <div>
            <button
              className="px-3 py-2 font-medium text-white rounded-full bg-black w-full md:w-auto"
              onClick={addQuestion}
            >
              Add Question
            </button>
          </div>
          <div className="flex items-center space-x-6">
            <button
              className="p-1 border border-black rounded-full"
              onClick={handlePrevQuestion}
            >
              <IconArrowNarrowLeft size={28} />
            </button>
            <p className="text-black text-xl">{`${currentQuestionIndex + 1}/${
              questions.length
            }`}</p>
            <button
              className="p-1 border border-black rounded-full"
              onClick={handleNextQuestion}
            >
              <IconArrowNarrowRight size={28} />
            </button>
          </div>
          {/* <div> */}
          {/* <button
              className="text-red-500 flex items-center"
              onClick={handleDeleteQuestion}
            >
              <IconTrash size={28} className="text-red-500 mr-2" /> Delete
            </button> */}
          {/* </div> */}
        </div>
      </div>
    </div>
  );
};

export default CustomisedQuestionsModal;
