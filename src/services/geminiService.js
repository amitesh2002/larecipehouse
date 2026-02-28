import { GoogleGenerativeAI } from '@google/generative-ai';

const MODEL_NAME = 'gemini-2.5-flash';

const getModel = () => {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  if (!key) {
    throw new Error('Missing VITE_GEMINI_API_KEY in environment.');
  }
  return new GoogleGenerativeAI(key).getGenerativeModel({ model: MODEL_NAME });
};

const parseJsonResponse = (text) => {
  const cleanText = text.replace(/```json|```/g, '').trim();
  return JSON.parse(cleanText);
};

const runPrompt = async (prompt) => {
  const model = getModel();
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return parseJsonResponse(text);
};

export const generateCaseProposal = (subject, objective, revision = '') =>
  runPrompt(`You are an expert management case writer with 20+ years of experience writing Harvard-style teaching cases. Based on the subject and teaching objective below, generate a structured case proposal in valid JSON format.

Subject: ${subject}
Teaching Objective: ${objective}
${revision ? `
Suggested Changes: ${revision}` : ''}

Return ONLY a JSON object with this exact structure:
{
  "caseTitle": "string",
  "storyline": "string (3-4 paragraphs, rich narrative with company name, protagonist, and central dilemma)",
  "learningOutcomes": ["string", "string", "string", "string"],
  "learningOutcomeDescriptions": ["string", "string", "string", "string"],
  "caseDescription": "string (summary of what the case covers)",
  "exhibits": [
    {
      "exhibitId": "EX01",
      "exhibitTitle": "string",
      "exhibitDescription": "string",
      "exhibitType": null
    }
  ]
}`);

export const generateInputItems = ({ caseTitle, caseDescription, learningOutcomes, exhibits, prompt }) =>
  runPrompt(`You are designing assessment questions for a management teaching case.
Case Title: ${caseTitle}
Case Description: ${caseDescription}
Learning Outcomes: ${learningOutcomes.join(', ')}
Exhibits Available: ${exhibits.map((e) => `${e.exhibitTitle}: ${e.exhibitDescription}`).join(' | ')}
Faculty Instruction: ${prompt}
Generate a set of student input items in JSON format.`);

export const generateExhibitData = ({ caseDescription, exhibit }) =>
  runPrompt(`You are a management data analyst. Generate realistic, precise exhibit data for a teaching case.
Case Description: ${caseDescription}
Exhibit Title: ${exhibit.exhibitTitle}
Exhibit Description: ${exhibit.exhibitDescription}
Exhibit Type: ${exhibit.exhibitType}
Return ONLY a JSON object with exhibitId, exhibitTitle, headers, rows, unit, source, footnote.`);

export const generateRubrics = ({ caseTitle, inputItems, instruction = '' }) =>
  runPrompt(`Generate evaluation rubrics for the following student input items from a management teaching case.
Case Title: ${caseTitle}
Input Items: ${JSON.stringify(inputItems)}
${instruction ? `Also evaluate students on: ${instruction}` : ''}
For each item, return a rubric JSON array with rubricLevels, correctAnswerGuidance, keyConceptsToCheck.`);
