// API Client for OpenAI integration
const API_BASE_URL = window.API_URL || 'http://localhost:3000';

async function analyzeVisaPaths(profile, ruleBasedEvaluation) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/analyze-visa-paths`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, ruleBasedEvaluation })
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('AI Analysis error:', error);
    throw error;
  }
}

async function getPersonalizedReasoning(profile, recommendedVisa, probability) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/personalized-reasoning`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, recommendedVisa, probability })
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Personalized reasoning error:', error);
    throw error;
  }
}

async function getLawyerSummary(profile, ruleBasedEvaluation, aiAnalysis) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/lawyer-summary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, ruleBasedEvaluation, aiAnalysis })
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Lawyer summary error:', error);
    throw error;
  }
}

