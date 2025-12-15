const OpenAI = require('openai');
const { buildPhase1Prompt, buildPhase2Prompt, buildPhase3Prompt } = require('./prompt-builder');

// Initialize OpenAI client lazily to allow server to start without API key
let openai = null;
function getOpenAIClient() {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY environment variable is not set. Please add it to your .env file.');
    }
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }
  return openai;
}

async function analyzeVisaPaths(profile, ruleBasedEvaluation) {
  try {
    const client = getOpenAIClient();
    const prompt = buildPhase1Prompt(profile, ruleBasedEvaluation);
    
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert immigration consultant. Always return valid JSON. Be realistic and professional in your assessments."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3
    });
    
    const content = response.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error("OpenAI API error (Phase 1):", error);
    throw new Error(`Failed to analyze visa paths: ${error.message}`);
  }
}

async function getPersonalizedReasoning(profile, recommendedVisa, probability) {
  try {
    const client = getOpenAIClient();
    const prompt = buildPhase2Prompt(profile, recommendedVisa, probability);
    
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a supportive but realistic immigration advisor. Write in a professional, encouraging tone."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7
    });
    
    return {
      reasoning: response.choices[0].message.content.trim()
    };
  } catch (error) {
    console.error("OpenAI API error (Phase 2):", error);
    throw new Error(`Failed to generate personalized reasoning: ${error.message}`);
  }
}

async function getLawyerSummary(profile, ruleBasedEvaluation, aiAnalysis) {
  try {
    const client = getOpenAIClient();
    const prompt = buildPhase3Prompt(profile, ruleBasedEvaluation, aiAnalysis);
    
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are preparing a legal brief for an immigration attorney. Use professional legal memo style."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.4
    });
    
    return {
      summary: response.choices[0].message.content.trim()
    };
  } catch (error) {
    console.error("OpenAI API error (Phase 3):", error);
    throw new Error(`Failed to generate lawyer summary: ${error.message}`);
  }
}

module.exports = {
  analyzeVisaPaths,
  getPersonalizedReasoning,
  getLawyerSummary
};

