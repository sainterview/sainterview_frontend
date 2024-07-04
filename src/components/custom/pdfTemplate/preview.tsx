import pdfMake from "pdfmake/build/pdfmake";
import React from "react";

export default function PreviewPDF({ previewData }: any) {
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
            text: `Email : ${previewData.email}`,
            alignment: "left",
            width: "50%",
            style: "header",
          },
          {
            text: `ID : ${previewData.id}`,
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
              previewData.parameter_scores,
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
          widths: ["auto", "*", "auto", "*", "auto"],
          body: [
            [
              ...previewData.parameter_scores.map((item: any) => ({
                text: item.parameter,
                border: [true, true, true, true],
                alignment: "center",
              })),
            ],
            [
              ...previewData.parameter_scores.map((item: any) => ({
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
            text: `Total Score : ${previewData.culture_fit_score}`,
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
            text: `Total Score : ${previewData.jd_cv_score}`,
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
            text: `Total Score : ${previewData.question_score}`,
            alignment: "right",
            width: "50%",
          },
        ],
      },
      "\n\n",
      { text: "Strength", style: "header" },
      "\n",
      { text: previewData.strength, style: "subheader" },
      "\n\n",
      { text: "Areas of Improvement", style: "header" },
      "\n",
      { text: previewData.areas_of_improvement, style: "subheader" },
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
    },
    // images: {
    //   logo: toDataURL("@/assets/images/logo.png"),
    // },
  };
  pdfMake.createPdf(docDefinition as any).open();
}
