import { PreviewDataType } from "@/types/interview";
import { formatDate, formatDateToHHMM } from "@/utils/dateTime";
import { transformString } from "@/utils/textFormate";
import pdfMake from "pdfmake/build/pdfmake";

interface PreviewPDF {
  previewData: {
    industry: string;
    department: string;
    job_role: string;
    designation: string;
    mode: string;
    rating_scale?: string;
    job_level: string;
    parameters: string[];
    job_description: string;
    cultural_fit: string;
    opening_remarks: string;
    closing_remarks: string;
    interviewer_name: string;
    avatar_url: string;
    avatar_id: number;
    generated_questions_count: number;
    participants: string[];
    start_date: Date;
    end_date: Date;
  };
  customQuestions: { question: string; answer: string }[];
  aiQuestions: { question: string; answer: string }[];
}

const Preview = ({ previewData, customQuestions, aiQuestions }: PreviewPDF) => {
  pdfMake.fonts = {
    Roboto: {
      normal:
        "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Regular.ttf",
      bold: "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Medium.ttf",
      italics:
        "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Italic.ttf",
      bolditalics:
        "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-MediumItalic.ttf",
    },
  };

  const docDefinition = {
    content: [
      { text: "Interview Draft ", style: "mainheading" },
      "\n",
      { text: "Basic Interview Details", style: "header" },
      "\n",
      {
        defaultStyle: {
          font: "Roboto",
        },
        style: "tableExample",
        table: {
          headerRows: 1,
          widths: ["*", "*", "*", "*", "*", "*"],
          body: [
            [
              {
                text: "Industry",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "Department",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "Designation",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "Job Role",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "Interview Mode",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "Rating Scale",
                border: [true, true, true, true],
                alignment: "center",
              },
            ],
            [
              {
                text: transformString(previewData.industry),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: transformString(previewData.department),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: transformString(previewData.designation),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: transformString(previewData.job_role),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: transformString(previewData.mode),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: transformString(previewData.rating_scale),
                border: [true, true, true, true],
                alignment: "center",
              },
            ],
          ],
        },
      },
      "\n",
      { text: "Interview Date And Time", style: "header" },
      "\n",
      {
        defaultStyle: {
          font: "Roboto",
        },
        style: "tableExample",
        table: {
          headerRows: 1,
          widths: ["*", "*", "*", "*"],
          body: [
            [
              {
                text: "Start Date",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "Start Time",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "End Date",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "End Time",
                border: [true, true, true, true],
                alignment: "center",
              },
            ],
            [
              {
                text: formatDate(previewData.start_date),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: formatDateToHHMM(previewData.start_date),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: formatDate(previewData.end_date),
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: formatDateToHHMM(previewData.end_date),
                border: [true, true, true, true],
                alignment: "center",
              },
            ],
          ],
        },
      },
      "\n",
      {
        columns: [
          {
            text: "Selected Parameters:",
            alignment: "left",
            style: "header",
            width: "30%",
          },
          {
            table: {
              body: [
                previewData.parameters.map((item) => ({
                  text: item,
                  alignment: "right", // Align text to the right
                  border: [false, false, false, false], // No borders
                })),
              ],
            },
            alignment: "right", // Align the whole table to the right
          },
        ],
      },

      "\n\n",
      { text: "Job Description", style: "header" },
      "\n",
      { text: previewData.job_description, style: "subheader" },
      "\n\n",
      { text: "Cultural Fit", style: "header" },
      "\n",
      { text: previewData.cultural_fit, style: "subheader" },
      "\n\n",
      { text: "Opening Remarks", style: "header" },
      "\n",
      { text: previewData.opening_remarks, style: "subheader" },
      "\n\n",
      { text: "Closing Remarks", style: "header" },
      "\n",
      { text: previewData.closing_remarks, style: "subheader" },
      "\n\n",
      { text: "Participants", style: "header" },
      "\n",
      {
        defaultStyle: {
          font: "Roboto",
        },
        style: "tableExample",
        table: {
          headerRows: 1,
          widths: ["auto", "*"],
          body: [
            [
              {
                text: "SL No",
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: "Email",
                border: [true, true, true, true],
                alignment: "center",
              },
            ],
            ...previewData.participants.map((item, index) => [
              {
                text: `${index + 1}`,
                border: [true, true, true, true],
                alignment: "center",
              },
              {
                text: item,
                border: [true, true, true, true],
                alignment: "center",
              },
            ]),
          ],
        },
      },
      "\n\n",
      { text: "Custom Questions", style: "header" },
      "\n",
      customQuestions && customQuestions.length > 0
        ? {
            defaultStyle: {
              font: "Roboto",
            },
            style: "tableExample",
            table: {
              headerRows: 1,
              widths: ["auto", "*"],
              body: [
                [
                  {
                    text: "SL No",
                    border: [true, true, true, true],
                    alignment: "center",
                  },
                  {
                    text: "Question",
                    border: [true, true, true, true],
                    alignment: "left",
                  },
                ],
                ...customQuestions.map((item, index) => [
                  {
                    text: `${index + 1}`,
                    border: [true, true, true, true],
                    alignment: "center",
                  },
                  {
                    text: item.question,
                    border: [true, true, true, true],
                    alignment: "left  ",
                  },
                ]),
              ],
            },
          }
        : {
            text: "No custom questions",
            alignment: "center",
            margin: [0, 10, 0, 0], // Optional margin to adjust spacing
          },
      [
        "\n\n",
        { text: "Generated Questions", style: "header" },
        "\n",
        previewData.generated_questions_count > 0
          ? {
              defaultStyle: {
                font: "Roboto",
              },
              style: "tableExample",
              table: {
                headerRows: 1,
                widths: ["auto", "*"],
                body: [
                  [
                    {
                      text: "SL No",
                      border: [true, true, true, true],
                      alignment: "center",
                    },
                    {
                      text: "Question",
                      border: [true, true, true, true],
                      alignment: "left",
                    },
                  ],
                  ...aiQuestions.map((item, index) => [
                    {
                      text: `${index + 1}`,
                      border: [true, true, true, true],
                      alignment: "center",
                    },
                    {
                      text: item.question,
                      border: [true, true, true, true],
                      alignment: "left",
                    },
                  ]),
                ],
              },
            }
          : {
              text: "No generated questions",
              alignment: "center",
              margin: [0, 10, 0, 0], // Optional margin to adjust spacing
            },
      ],
    ],
    styles: {
      header: {
        fontSize: 15,
        bold: true,
        alignment: "left",
      },
      subheader: {
        fontSize: 13,
        alignment: "left",
      },
      tableExample: {
        margin: [0, 5, 0, 15],
      },
      mainheading: {
        fontSize: 20,
        bold: true,
        alignment: "center",
      },
    },
  };

  pdfMake.createPdf(docDefinition as any).open();
};

export default Preview;
