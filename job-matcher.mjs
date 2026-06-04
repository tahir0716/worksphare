import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load the environment variables from .env.local
dotenv.config({ path: '.env.local' });

const ai = new GoogleGenAI({});

const sampleCV = `
Tahir Rafique
Education: BS (Honours) in English, GPA: 3.78
Skills: Creative Writing, Literary Research, Content Creation, Project Coordination.
`;

const sampleJobDescription = `
Role: Digital Content Specialist
Responsibilities: Write compelling creative copy and coordinate project tasks.
`;

async function matchJob() {
  try {
    console.log("Analyzing fit with Gemini...");
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        Analyze the following Candidate Profile and Job Description.
        Provide a Match Score (0% to 100%) and brief bullet points for Strengths and Gaps.
        
        Candidate Profile: ${sampleCV}
        Job Description: ${sampleJobDescription}
      `,
    });

    console.log("\n================ JOB MATCH REPORT ================");
    console.log(response.text);
    console.log("==================================================");

  } catch (error) {
    console.error("Error running job match:", error);
  }
}

matchJob();