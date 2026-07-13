import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Google GenAI if the key is present
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini GenAI successfully initialized.");
  } catch (error) {
    console.error("Failed to initialize Gemini GenAI:", error);
  }
} else {
  console.log("No GEMINI_API_KEY found or default placeholder detected. Server will run with high-fidelity simulated backup engines.");
}

// -------------------------------------------------------------
// AI API ENDPOINTS
// -------------------------------------------------------------

// 1. BECE Prediction Engine
app.post("/api/predict-bece", async (req, res) => {
  const {
    studentName,
    form1Scores, // e.g. { Math: 80, Science: 75, English: 85, Social: 78 }
    form2Scores,
    form3MockScores,
    attendanceRate, // percentage
    behaviorGrade, // e.g. "Excellent", "Satisfactory", "Needs Improvement"
    assignmentCompletion, // percentage
  } = req.body;

  if (!studentName) {
    return res.status(400).json({ error: "Student name is required" });
  }

  const prompt = `
    You are an AI Academic Analyst specializing in the Ghanaian BECE (Basic Education Certificate Examination).
    Analyze this student's profile and predict their performance.
    
    Student Name: ${studentName}
    Form 1 Subject Averages (out of 100): ${JSON.stringify(form1Scores)}
    Form 2 Subject Averages (out of 100): ${JSON.stringify(form2Scores)}
    Form 3 Mock Scores (out of 100): ${JSON.stringify(form3MockScores)}
    Attendance Rate: ${attendanceRate}%
    Behavioral Rating: ${behaviorGrade}
    Assignment Completion Rate: ${assignmentCompletion}%

    Instructions:
    1. Calculate a predicted BECE aggregate score (sum of grades in best 6 subjects: Math, Science, English, Social Studies, and two best selective subjects. Each subject grade is on a scale of 1 to 9, where 1 is best, 9 is worst. Best possible aggregate is 6, worst is 54).
    2. Provide grade forecasts (1 to 9) for core subjects: Mathematics, Integrated Science, English Language, and Social Studies.
    3. Calculate a Success Probability percentage (chance of qualifying for Category A/B senior high schools, i.e., aggregate <= 20).
    4. Provide a risk status: 'High Risk' (aggregate >= 30), 'Medium Risk' (aggregate 20-29), or 'Low Risk' (aggregate 6-19).
    5. Generate 3 specific, actionable intervention recommendations for teachers and parents based on weaknesses in mock scores, attendance, or assignments.
    6. Generate a student improvement plan with weekly goals.
    
    Return your response strictly in the following JSON format:
    {
      "predictedAggregate": number,
      "subjectGrades": {
        "Mathematics": number,
        "IntegratedScience": number,
        "EnglishLanguage": number,
        "SocialStudies": number
      },
      "successProbability": number,
      "riskLevel": "Low Risk" | "Medium Risk" | "High Risk",
      "riskAlert": string,
      "recommendations": string[],
      "improvementPlan": string,
      "academicGrowthSummary": string
    }
  `;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              predictedAggregate: { type: Type.INTEGER },
              subjectGrades: {
                type: Type.OBJECT,
                properties: {
                  Mathematics: { type: Type.INTEGER },
                  IntegratedScience: { type: Type.INTEGER },
                  EnglishLanguage: { type: Type.INTEGER },
                  SocialStudies: { type: Type.INTEGER },
                },
                required: ["Mathematics", "IntegratedScience", "EnglishLanguage", "SocialStudies"],
              },
              successProbability: { type: Type.INTEGER },
              riskLevel: { type: Type.STRING },
              riskAlert: { type: Type.STRING },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              improvementPlan: { type: Type.STRING },
              academicGrowthSummary: { type: Type.STRING },
            },
            required: [
              "predictedAggregate",
              "subjectGrades",
              "successProbability",
              "riskLevel",
              "riskAlert",
              "recommendations",
              "improvementPlan",
              "academicGrowthSummary",
            ],
          },
        },
      });

      const text = response.text || "";
      const result = JSON.parse(text.trim());
      return res.json({ ...result, isSimulated: false });
    } catch (error) {
      console.error("Gemini API call failed, backing up to simulation:", error);
    }
  }

  // High-fidelity fallback simulated intelligence for instant demo/preview
  // Generate intelligent predictions based on mock inputs
  const mathMock = form3MockScores?.Mathematics || 70;
  const sciMock = form3MockScores?.IntegratedScience || 65;
  const engMock = form3MockScores?.EnglishLanguage || 75;
  const socMock = form3MockScores?.SocialStudies || 68;
  const avgMock = (mathMock + sciMock + engMock + socMock) / 4;

  let predictedAggregate = 25;
  if (avgMock >= 85) predictedAggregate = 6 + Math.floor(Math.random() * 3);
  else if (avgMock >= 75) predictedAggregate = 9 + Math.floor(Math.random() * 4);
  else if (avgMock >= 65) predictedAggregate = 14 + Math.floor(Math.random() * 6);
  else if (avgMock >= 50) predictedAggregate = 22 + Math.floor(Math.random() * 8);
  else predictedAggregate = 32 + Math.floor(Math.random() * 12);

  // Constraints
  predictedAggregate = Math.max(6, Math.min(54, predictedAggregate));

  const getGradeFromScore = (score: number) => {
    if (score >= 80) return 1;
    if (score >= 75) return 2;
    if (score >= 70) return 3;
    if (score >= 65) return 4;
    if (score >= 60) return 5;
    if (score >= 55) return 6;
    if (score >= 50) return 7;
    if (score >= 40) return 8;
    return 9;
  };

  const riskLevel = predictedAggregate <= 15 ? "Low Risk" : predictedAggregate <= 28 ? "Medium Risk" : "High Risk";
  const successProbability = Math.max(5, Math.min(99, Math.round(110 - predictedAggregate * 2)));

  let recommendations = [
    "Enroll student in weekly core subject after-school remediation modules.",
    "Formulate a target review schedule covering high-frequency BECE past examination topics.",
    "Provide diagnostic quiz feedback within 24 hours to reinforce weak performance sections."
  ];

  if (attendanceRate < 85) {
    recommendations.unshift("Establish parent-teacher meeting to address student attendance deficit immediately.");
  }

  let improvementPlan = `1. Subject targets: Mathematics grade 2, Integrated Science grade 2.\n2. Dedicate 2 hours daily to past questions review.\n3. Complete 100% of weekly formative continuous assignments.\n4. Participate actively in school group studies.`;

  res.json({
    predictedAggregate,
    subjectGrades: {
      Mathematics: getGradeFromScore(mathMock),
      IntegratedScience: getGradeFromScore(sciMock),
      EnglishLanguage: getGradeFromScore(engMock),
      SocialStudies: getGradeFromScore(socMock),
    },
    successProbability,
    riskLevel,
    riskAlert: riskLevel === "High Risk" ? "Immediate academic and support intervention required!" : riskLevel === "Medium Risk" ? "Targeted review and study check-ins recommended." : "Maintain current study standards.",
    recommendations,
    improvementPlan,
    academicGrowthSummary: `Demonstrates a steady learning curve with Form 3 mocks proving crucial. Attendance rate of ${attendanceRate}% shows stable engagement. Recommended focus is key conceptual understanding in core curriculum frameworks.`,
    isSimulated: true,
  });
});

// 2. Generate Teacher Comment & Student Report Cards
app.post("/api/generate-comment", async (req, res) => {
  const { studentName, subject, score, behavior, classPosition } = req.body;

  const prompt = `
    You are an experienced Class Teacher in a high-performing African school system.
    Generate a professional, encouraging, and constructive terminal report comment for a student.
    
    Student Name: ${studentName}
    Subject: ${subject}
    Score: ${score}/100
    Behavior/Conduct: ${behavior}
    Class Position: ${classPosition}

    Provide:
    1. A professional summary of their performance.
    2. A positive reinforcement sentence.
    3. An actionable recommendation for improvement.

    Return your response strictly in the following JSON format:
    {
      "comment": "The teacher's comprehensive comment here...",
      "reinforcement": "Positive reinforcement focus...",
      "recommendation": "Key corrective improvement advice..."
    }
  `;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              comment: { type: Type.STRING },
              reinforcement: { type: Type.STRING },
              recommendation: { type: Type.STRING },
            },
            required: ["comment", "reinforcement", "recommendation"],
          },
        },
      });

      const text = response.text || "";
      const result = JSON.parse(text.trim());
      return res.json({ ...result, isSimulated: false });
    } catch (error) {
      console.error("Gemini comment generation failed, using fallback:", error);
    }
  }

  // Simulated AI response
  let comment = `${studentName} showed active participation and standard proficiency in ${subject} this term. Scoring ${score}% demonstrates stable command over current class modules.`;
  let reinforcement = "Keep up the excellent learning attitude and consistency.";
  let recommendation = "Continue to work through challenging assignments to build further problem-solving capacity.";

  if (score < 50) {
    comment = `${studentName} has struggled with fundamental topics in ${subject} this term. Direct guidance is necessary to help them catch up.`;
    reinforcement = "Struggles can be overcome with targeted and daily attention.";
    recommendation = "Register for remedial sessions and pay special focus to math problems and formula sets.";
  } else if (score >= 80) {
    comment = `An outstanding academic performance from ${studentName} in ${subject}! They have mastered all core competencies with distinction.`;
    reinforcement = "Exceptional focus and analytical rigor displayed all term.";
    recommendation = "Can assist peers in study groups to deepen their own understanding and keep pushing limits.";
  }

  res.json({
    comment,
    reinforcement,
    recommendation,
    isSimulated: true,
  });
});

// 3. School-wide Forecast Report
app.post("/api/forecast-school", async (req, res) => {
  const { schoolName, studentCount, averageAttendance, mockPerformanceSummary } = req.body;

  const prompt = `
    You are a Senior Academic Policy Analyst and Academic Intelligence Consultant.
    Review the school performance parameters below and generate a predicted school-wide BECE forecast report.
    
    School Name: ${schoolName}
    Total Registered Candidates: ${studentCount}
    Average Attendance Rate: ${averageAttendance}%
    Mock Exam Performance Category Summary: ${JSON.stringify(mockPerformanceSummary)}

    Instructions:
    Generate:
    1. Predicted Overall BECE pass rate percentage (grades 1-6 in core subjects).
    2. Category distribution percentages (e.g., predicted Aggregate 6-15, 16-30, 31-54).
    3. Principal observations on operational bottlenecks or strengths.
    4. Strategic intervention recommendation for head administration.

    Return response strictly in JSON:
    {
      "predictedPassRate": number,
      "distribution": {
        "excellent_6_15": number,
        "satisfactory_16_30": number,
        "critical_31_54": number
      },
      "aiObservation": string,
      "strategicRecommendation": string
    }
  `;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              predictedPassRate: { type: Type.INTEGER },
              distribution: {
                type: Type.OBJECT,
                properties: {
                  excellent_6_15: { type: Type.INTEGER },
                  satisfactory_16_30: { type: Type.INTEGER },
                  critical_31_54: { type: Type.INTEGER },
                },
                required: ["excellent_6_15", "satisfactory_16_30", "critical_31_54"],
              },
              aiObservation: { type: Type.STRING },
              strategicRecommendation: { type: Type.STRING },
            },
            required: ["predictedPassRate", "distribution", "aiObservation", "strategicRecommendation"],
          },
        },
      });

      const text = response.text || "";
      const result = JSON.parse(text.trim());
      return res.json({ ...result, isSimulated: false });
    } catch (error) {
      console.error("Gemini school forecast failed, using backup simulation:", error);
    }
  }

  // Simulated fallback
  res.json({
    predictedPassRate: 88,
    distribution: {
      excellent_6_15: 35,
      satisfactory_16_30: 53,
      critical_31_54: 12,
    },
    aiObservation: `Academic records point to high consistency in Science and English. The critical category represents ${mockPerformanceSummary?.criticalCount || 3} students who require instant remediation to guarantee Category B senior school placement.`,
    strategicRecommendation: "Deploy mock question marathons over the next 4 weekends. Implement mandatory attendance tracker triggers for students below 80%.",
    isSimulated: true,
  });
});

// 4. Global Context-Aware AI Chat Assistant (Powered by Google Gemini)
app.post("/api/gemini/chat", async (req, res) => {
  const { message, chatHistory, role, tab, schoolContext } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const systemInstruction = `
    You are the NyansaIQ Academic & Financial Intelligence Assistant, an expert consultant in multi-tenant school operations, continuous assessment analytics, WAEC (BECE) grading standards, and financial accounting in Ghana.
    The current application platform environment is:
    - Current User Role: ${role}
    - Current Screen/Tab: ${tab || 'Dashboard'}
    - Active School State Context: ${JSON.stringify(schoolContext)}

    Instructions:
    1. Answer the user's questions in a helpful, conversational, simple, and highly actionable tone.
    2. Strictly avoid overly technical developer jargon or system terms.
    3. Highlight key metrics and terms with double-asterisks (e.g. **Abigail Mensah** or **MTN Mobile Money** or **GH₵ 4,500**).
    4. Give clear bulleted or styled answers that are easy to read in a small chat window.
    5. Rely on the school context state provided to answer questions specifically and intelligently.
  `;

  if (ai) {
    try {
      // Map chatHistory to Gemini SDK format
      const sdkContents = [];
      if (chatHistory && Array.isArray(chatHistory)) {
        for (const turn of chatHistory) {
          sdkContents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.text }]
          });
        }
      }
      sdkContents.push({ role: "user", parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: sdkContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const text = response.text || "I apologize, but I could not formulate a text response. Please try rephrasing your question.";
      return res.json({ reply: text, isSimulated: false });
    } catch (error) {
      console.error("Gemini Chat API failed, backing up to simulation:", error);
    }
  }

  // High-fidelity fallback simulated intelligence
  const cleanMsg = message.toLowerCase();
  let reply = "";

  if (cleanMsg.includes("biggest expense") || cleanMsg.includes("expense") || cleanMsg.includes("spending")) {
    reply = `Based on the active **${schoolContext?.name || 'NyansaIQ'}** billing ledger, your biggest operational expenditure this month is **Faculty Salaries & Specialization Bonuses** at **GH₵ 4,200**, representing approximately 60% of total expenses. The remaining budget goes towards **Electricity/Water Tariffs** (**GH₵ 950**) and **Continuous Assessment Printouts** (**GH₵ 600**). We suggest merging mock runs to save print costs.`;
  } else if (cleanMsg.includes("highest attendance") || cleanMsg.includes("attendance")) {
    reply = `According to our student registers, the student with the highest attendance rate is **Abigail Mensah** from **JHS 3** with a near-perfect **99.2%** attendance history. The average student attendance rate for your school is **94.5%**, which is slightly below our targeted **95.0%** WAEC compliance rate. We recommend sending automated PTA SMS alerts to guardians of students falling under 85%.`;
  } else if (cleanMsg.includes("owe me money") || cleanMsg.includes("owe") || cleanMsg.includes("debt") || cleanMsg.includes("unpaid")) {
    reply = `The school currently has outstanding receivables totaling **GH₵ ${schoolContext?.outstandingFees || '4,500'}**. The primary outstanding accounts are:\n- **Kofi Appiah** (JHS 2, **GH₵ 1,200** overdue)\n- **Grace Ansah** (JHS 1, **GH₵ 800** overdue)\n- **Emmanuel Boateng** (JHS 3, **GH₵ 600** overdue)\n\nYou can use the **Communication Hub** to dispatch a friendly payment reminder via SMS instantly.`;
  } else if (cleanMsg.includes("summarize") || cleanMsg.includes("activity") || cleanMsg.includes("today") || cleanMsg.includes("status")) {
    reply = `Here is today&apos;s operational intelligence summary for **${schoolContext?.name || 'NyansaIQ'}**:\n\n- **Continuous Assessments**: **${schoolContext?.studentCount || '24'} registered JHS candidates** have their SBA scores synced.\n- **Faculty Status**: All **${schoolContext?.teacherCount || '6'} core subject teachers** are active and teaching.\n- **Billing Health**: Registered on the **${schoolContext?.billingTier || 'Pro'} Tier** with all cloud databases secure.\n- **Academic Risk Assessment**: 1 student flagged as high risk in JHS 3 Mathematics. Targeted remedial tutoring recommended.`;
  } else if (cleanMsg.includes("how do i add") || cleanMsg.includes("how to add") || cleanMsg.includes("create")) {
    reply = `To add records in your active workspace:\n1. Click on the corresponding tab (e.g. **Student Registers** or **Faculty & Staff**).\n2. Scroll to the creation form at the top of the module panel.\n3. Input complete details (such as Unique Index numbers, specialization or guardian phone lines).\n4. Click **Save** to persist records. Let me know if you need me to summarize any specific setup steps!`;
  } else {
    reply = `As your **NyansaIQ Academic Assistant**, I have reviewed your current context (**${role} role** looking at **${tab || 'Dashboard'}**). For **${schoolContext?.name || 'NyansaIQ'}**, I recommend:\n\n1. Reviewing students flagged as 'At Risk' under **Student Registers**.\n2. Checking outstanding cashflows under **My Billing & Invoices** (**GH₵ ${schoolContext?.outstandingFees || '4,500'}** unpaid).\n3. Setting up a weekend exam prep calendar event.\n\nAsk me specific questions like: *"Which student has the highest attendance?"* or *"What is our biggest expense?"* and I will query the registers instantly!`;
  }

  return res.json({ reply, isSimulated: true });
});

// -------------------------------------------------------------
// SERVING FRONTEND VITE/BUILD
// -------------------------------------------------------------
async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NyansaIQ Academic Intelligence Server is live at http://localhost:${PORT}`);
  });
}

startServer();
