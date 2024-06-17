import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

export default function IndividualReport(data: any) {
  enum TabList {
    Overall = "Overall",
    Parameters = "Parameters",
    CultureFit = "Culture Fit",
    JDCVMatch = "JD/CV Match",
    CustomQuestions = "Custom Questions",
  }

  const attendee_id = "ATND028";
  const email = "praj2k2@gmail.com";

  const dummySpecificData = {
    [TabList.Parameters]: [
      {
        tags: [
          { name: "Technical Proficiency", value: 95 },
          { name: "Problem-Solving Aptitude", value: 92 },
          { name: "Communication Skills", value: 80 },
          { name: "Time Management", value: 88 },
          { name: "Adaptability", value: 75 },
        ],
        overall_score: 7.8,
      },
    ],
    [TabList.CultureFit]: [
      {
        tags: [
          { name: "Team Collaboration", value: 90 },
          { name: "Value Alignment", value: 85 },
          { name: "Enthusiasm", value: 92 },
          { name: "Growth Mindset", value: 88 },
          { name: "Initiative", value: 78 },
        ],
        overall_score: 8,
      },
    ],
    [TabList.JDCVMatch]: [
      {
        tags: [
          { name: "Experience Relevance", value: 92 },
          { name: "Skill Match", value: 88 },
          { name: "Education Fit", value: 75 },
          { name: "Project Experience", value: 95 },
          { name: "Career Progression", value: 80 },
        ],
        overall_score: 8,
      },
    ],
    [TabList.CustomQuestions]: [
      {
        tags: [
          { name: "Industry Knowledge", value: 85 },
          { name: "Problem Solving", value: 92 },
          { name: "Leadership", value: 78 },
          { name: "Technical Skills", value: 95 },
          { name: "Communication", value: 80 },
        ],
        overall_score: 9,
      },
    ],
  };

  const newData = [
    {
      id: "ATTND5432",
      email: "praj2k2@example.com",
      culture_fit_score: 80,
      jd_cv_score: 90,
      question_score: 70,
      parameter_scores: [
        {
          parameter: "Technical Knowledge",
          score: 20,
        },
        {
          parameter: "Communication",
          score: 30,
        },
        {
          parameter: "Leadership",
          score: 40,
        },
        {
          parameter: "Collaboration",
          score: 50,
        },
        {
          parameter: "Initiative",
          score: 60,
        },
      ],
      strength:
        " Your ability to collaborate and foster teamwork was evident as you united the team to leverage their collective knowledge and efforts. This is a crucial leadership skill, as it fosters a collaborative environment where team members feel valued and motivated. Additionally, your problem-solving skills were showcased by tackling the concurrency issue head-on and implementing a synchronization algorithm. This shows that you can identify problems, analyze them, and come up with effective solutions.",

      Weakness:
        "Proactive issue detection could be enhanced by identifying potential concurrency issues early on through code reviews or pre-emptive testing, which might prevent such difficulties from arising. Additionally, ensuring that the solutions and methodologies used are well-documented can help in future projects. Creating comprehensive documentation and encouraging knowledge sharing within the team can improve overall efficiency and preparedness.",
      areas_of_improvement: "Well done and good job. Keep it up.",
    },
  ];

  const styles = StyleSheet.create({
    topContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 4,
      marginVertical: 7,
      marginHorizontal: 4, // Adjust as needed
    },
    topText: {
      fontSize: 15,
      fontWeight: "extrabold",
    },
    container: {
      flexDirection: "column",
      marginVertical: 7,
      marginHorizontal: 4,
      padding: 4,
      boxShadow:
        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    },
    heading: {
      fontSize: 13,
      fontWeight: "extrabold",
    },
    row: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 4,
    },
    cell: {
      flex: 1,
      textAlign: "center",
      fontSize: 10,
      padding: 4,
    },
    oddRow: {
      backgroundColor: "#F3F4F6",
    },
    topHeader: {
      height: "75px",
      width: "100%",
      padding: "10px 0 0 5px",
    },
    topHeaderImage: {
      width: 180,
      height: 70,
    },
    TopRow: {
      width: "100%",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 0 5px 0",
      fontSize: "12px",
      fontWeight: "extrabold",
      borderBottom: "1px solid black",
    },
    score: {
      display: "flex",
      flexDirection: "row",
    },
    descriptionView: {
      display: "flex",
      padding: "10px",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      gap: 40,
    },
    descriptionSpecView: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      gap: 15,
    },
    descriptionTextTitle: {
      fontSize: 12,
      fontWeight: "bold",
    },
    descriptionText: {
      fontSize: 11,
    },
  });

  console.log(data.data, "pdf data");

  return (
    <Document>
      <Page size="A4">
        <View style={styles.topHeader}>
          <Image
            src="data:image/png;base64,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"
            style={styles.topHeaderImage}
            fixed={true}
          />
        </View>
        <View style={styles.container}>
          <View style={styles.topContainer}>
            <Text style={styles.topText}>Email: {newData[0].email}</Text>
            <Text style={styles.topText}>ID: {newData[0].id}</Text>
          </View>
          {Object.entries(newData).map(([tabName, data]) => (
            <View key={tabName} style={styles.container}>
              <View style={styles.TopRow}>
                <Text style={styles.heading}>{tabName}</Text>
                <View style={styles.score}>
                  <Text>Total Score : </Text>
                  {/* <Text>{data[0].overall_score * 10}</Text> */}
                </View>
              </View>
              {tabName === "parameter_scores" ? (
                <>
                  <View style={styles.row}>
                    {newData[0].parameter_scores.map((tag, index) => (
                      <Text key={index} style={styles.cell}>
                        {tag.parameter}
                      </Text>
                    ))}
                  </View>
                  <View>
                    <View style={styles.row}>
                      {newData[0].parameter_scores.map((tag, index) => (
                        <Text
                          key={index}
                          style={{ ...styles.cell, ...styles.oddRow }}
                        >
                          {tag.score}
                        </Text>
                      ))}
                    </View>
                  </View>
                </>
              ) : null}
            </View>
          ))}
          <View style={styles.descriptionView}>
            <View style={styles.descriptionSpecView}>
              <Text style={styles.descriptionTextTitle}>Weakness</Text>
              <Text style={styles.descriptionText}>{newData[0].Weakness}</Text>
            </View>
            <View>
              <Text style={styles.descriptionTextTitle}>Strength</Text>
              <Text style={styles.descriptionText}>{newData[0].strength}</Text>
            </View>
            <View>
              <Text style={styles.descriptionTextTitle}>
                Areas of Improvement
              </Text>
              <Text style={styles.descriptionText}>
                {newData[0].areas_of_improvement}
              </Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
