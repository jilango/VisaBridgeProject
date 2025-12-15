// Prompt builder for OpenAI API calls

function formatProfileForPrompt(profile) {
  return `
Profile Data:
- OPT Period: ${profile.optStart || 'Not set'} to ${profile.optEnd || 'Not set'}
- STEM Extension Eligible: ${profile.stemEligible ? 'Yes' : 'No'}
- Highest Degree: ${profile.hasMastersOrPhD ? 'Master\'s or PhD' : 'Below Master\'s'}
- Peer-reviewed Papers: ${profile.papers}
- Google Scholar Citations: ${profile.citations}
- Patents Granted: ${profile.patents}
- International Awards: ${profile.intlAwards}
- National Awards: ${profile.natAwards}
- Major Media Mentions: ${profile.majorMedia}
- Peer Review/Judging Invites: ${profile.peerReview}
- Selective Memberships: ${profile.selectiveMemberships}
- Leadership/Critical Roles: ${profile.leadRoles}
- Employer Reputation: ${profile.companyRep}
- Compensation Percentile: ${profile.salaryPercentile}%
- Endeavor Impact Level: ${profile.endeavorImpact} (0=Local, 1=Regional, 2=National, 3=International)
- Recommendation Letters: ${profile.recommendationLetters}
- Team Lead/Executive Letters: ${profile.teamLeadLetters}
- Grants Won: ${profile.grants}
- Degree Matches Role: ${profile.degreeMajorMatch ? 'Yes' : 'No'}
- Specialty Occupation Role: ${profile.roleIsSpecialty ? 'Yes' : 'No'}
- Employer Will Sponsor: ${profile.employerSponsorship ? 'Yes' : 'No'}
`.trim();
}

function formatRuleBasedEvaluation(evaluation) {
  let text = "Rule-based Evaluation Results:\n";
  for (const [key, track] of Object.entries(evaluation.tracks || evaluation)) {
    text += `\n${track.label}: ${track.strength} (${track.met || 0} met, ${track.missing || 0} missing)\n`;
    if (track.statuses) {
      const metCriteria = Object.entries(track.statuses)
        .filter(([_, status]) => status === 'met')
        .map(([code]) => code);
      const missingCriteria = Object.entries(track.statuses)
        .filter(([_, status]) => status === 'missing')
        .map(([code]) => code);
      if (metCriteria.length > 0) {
        text += `  Met: ${metCriteria.join(', ')}\n`;
      }
      if (missingCriteria.length > 0) {
        text += `  Missing: ${missingCriteria.join(', ')}\n`;
      }
    }
  }
  return text;
}

function buildPhase1Prompt(profile, ruleBasedEvaluation) {
  return `You are an expert immigration consultant analyzing visa eligibility. Analyze the following profile and provide visa path recommendations.

${formatProfileForPrompt(profile)}

${formatRuleBasedEvaluation(ruleBasedEvaluation)}

Evaluate the following visa paths:
- O-1A (Extraordinary Ability)
- EB-1A (Extraordinary Ability Immigrant)
- EB-2 NIW (National Interest Waiver)
- H-1B (Specialty Occupation)

For each visa path, provide:
1. Probability percentage (0-100%) - be realistic based on the profile
2. Brief rationale (2-3 sentences explaining why this probability)
3. Top 3 strengths that support this visa path
4. Top 3 gaps/concerns that limit eligibility

Return your response as a JSON object with this exact structure:
{
  "recommendations": [
    {
      "visa": "O-1A",
      "probability": 75,
      "rationale": "Brief explanation...",
      "strengths": ["Strength 1", "Strength 2", "Strength 3"],
      "gaps": ["Gap 1", "Gap 2", "Gap 3"]
    }
  ],
  "primaryRecommendation": "O-1A"
}

Be realistic and professional. Consider both the rule-based evaluation and the nuanced factors that affect visa approval.`;
}

function buildPhase2Prompt(profile, recommendedVisa, probability) {
  return `You are a supportive but realistic immigration advisor. Write a personalized message for someone who has been recommended the ${recommendedVisa} visa path with a ${probability}% probability of success.

${formatProfileForPrompt(profile)}

Write a personalized, motivating message (300-400 words) that:
- Celebrates their achievements and strengths
- Realistically addresses challenges and gaps
- Provides actionable next steps to improve their profile
- Maintains hope while being honest about timelines and requirements
- Uses a professional, encouraging, but not overly optimistic tone

Return only the message text, no JSON or additional formatting.`;
}

function buildPhase3Prompt(profile, ruleBasedEvaluation, aiAnalysis) {
  return `You are preparing a detailed legal brief for an immigration attorney. Create a comprehensive analysis based on the following information.

${formatProfileForPrompt(profile)}

${formatRuleBasedEvaluation(ruleBasedEvaluation)}

AI Analysis Summary:
${aiAnalysis ? JSON.stringify(aiAnalysis, null, 2) : 'Not available'}

Create a comprehensive legal brief (500-700 words) covering:

1. Executive Summary
   - Brief overview of the candidate's profile
   - Primary recommended visa path(s)
   - Overall assessment

2. Profile Strengths (with evidence)
   - Detailed breakdown of strong points
   - Supporting evidence from the profile

3. Profile Gaps (with mitigation strategies)
   - Areas of concern
   - Specific recommendations to address gaps

4. Recommended Visa Path(s) with Legal Reasoning
   - Detailed analysis of each viable path
   - Legal basis for recommendations

5. Risk Assessment
   - Potential challenges
   - Likelihood of success

6. Action Items & Timeline
   - Specific steps to take
   - Realistic timeline expectations

7. Supporting Documentation Checklist
   - Required documents
   - Recommended additional evidence

Format: Professional legal memo style, suitable for attorney review. Use clear section headers and bullet points where appropriate.`;
}

module.exports = {
  buildPhase1Prompt,
  buildPhase2Prompt,
  buildPhase3Prompt
};

