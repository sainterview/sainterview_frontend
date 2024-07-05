import { SpecificAttendeeDetails } from "@/types/interview";
import { transformString } from "@/utils/textFormate";
import pdfMake from "pdfmake/build/pdfmake";

const PdfTemplate = (reportData: SpecificAttendeeDetails) => {
  const calculateTotalScore = (data: any) => {
    if (!data || data.length === 0) return 0;

    // Calculate sum of parameter scores
    const parameterScoreSum = data.reduce(
      (total: number, param: any) => total + param.score,
      0,
    );

    return parameterScoreSum;
  };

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
  var docDefinition = {
    content: [
      {
        columns: [
          {
            text: `Name : ${reportData.name}`,
            alignment: "left",
            width: "100%",
            style: "header",
          },
        ],
      },
      "\n",
      {
        columns: [
          {
            text: `Email : ${reportData.email}`,
            alignment: "left",
            width: "50%",
            style: "header",
          },
          {
            text: `ID : ${reportData.id}`,
            alignment: "right",
            width: "50%",
            style: "header",
          },
        ],
      },
      "\n\n",
      {
        columns: [
          {
            text: "Parameters",
            alignment: "left",
            style: "header",

            width: "50%",
          },
          {
            text: `Total Score : ${calculateTotalScore(
              reportData.parameter_scores,
            )}`,
            alignment: "right",
            width: "50%",
          },
        ],
      },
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
              ...reportData.parameter_scores.map((item: any) => ({
                text: transformString(item.parameter),
                border: [true, true, true, true],
                alignment: "center",
              })),
            ],
            [
              ...reportData.parameter_scores.map((item: any) => ({
                text: item.score,
                border: [true, true, true, true],
                alignment: "center",
              })),
            ],
          ],
        },
      },
      "\n",
      {
        columns: [
          {
            text: "Culture Fit",
            alignment: "left",
            style: "header",

            width: "50%",
          },
          {
            text: `Total Score : ${reportData.culture_fit_score}`,
            alignment: "right",
            width: "50%",
          },
        ],
      },
      "\n",
      {
        columns: [
          {
            text: "JD CV",
            style: "header",
            alignment: "left",
            width: "50%",
          },
          {
            text: `Total Score : ${reportData.jd_cv_score}`,
            alignment: "right",
            width: "50%",
          },
        ],
      },
      "\n",
      {
        columns: [
          {
            text: "Custom Questions",
            style: "header",

            alignment: "left",
            width: "50%",
          },
          {
            text: `Total Score : ${reportData.question_score}`,
            alignment: "right",
            width: "50%",
          },
        ],
      },
      "\n\n",
      { text: "Strength", style: "header" },
      "\n",
      { text: reportData.strength, style: "subheader" },
      "\n\n",
      { text: "Areas of Improvement", style: "header" },
      "\n",
      { text: reportData.areas_of_improvement, style: "subheader" },
      "\n\n",
      { text: "Overall", style: "header" },
      "\n",
      { text: reportData.overall, style: "subheader" },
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
        margin: [0, 5, 0, 5],
        width: "100%",
        fontSize: 10,
      },
    },
    // images: {
    //   logo: toDataURL("@/assets/images/logo.png"),
    // },
  };
  pdfMake.createPdf(docDefinition as any).open();
};

export default PdfTemplate;
