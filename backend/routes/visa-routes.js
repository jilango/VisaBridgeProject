const express = require('express');
const router = express.Router();
const { analyzeVisaPaths, getPersonalizedReasoning, getLawyerSummary } = require('../services/openai-service');

router.post('/analyze-visa-paths', async (req, res) => {
  try {
    const { profile, ruleBasedEvaluation } = req.body;
    
    if (!profile) {
      return res.status(400).json({ error: 'Profile data is required' });
    }
    
    const result = await analyzeVisaPaths(profile, ruleBasedEvaluation);
    res.json(result);
  } catch (error) {
    console.error('Error in analyze-visa-paths:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze visa paths' });
  }
});

router.post('/personalized-reasoning', async (req, res) => {
  try {
    const { profile, recommendedVisa, probability } = req.body;
    
    if (!profile || !recommendedVisa || probability === undefined) {
      return res.status(400).json({ error: 'Profile, recommendedVisa, and probability are required' });
    }
    
    const result = await getPersonalizedReasoning(profile, recommendedVisa, probability);
    res.json(result);
  } catch (error) {
    console.error('Error in personalized-reasoning:', error);
    res.status(500).json({ error: error.message || 'Failed to generate personalized reasoning' });
  }
});

router.post('/lawyer-summary', async (req, res) => {
  try {
    const { profile, ruleBasedEvaluation, aiAnalysis } = req.body;
    
    if (!profile) {
      return res.status(400).json({ error: 'Profile data is required' });
    }
    
    const result = await getLawyerSummary(profile, ruleBasedEvaluation, aiAnalysis);
    res.json(result);
  } catch (error) {
    console.error('Error in lawyer-summary:', error);
    res.status(500).json({ error: error.message || 'Failed to generate lawyer summary' });
  }
});

module.exports = router;

