// Form Configuration - Centralized form field definitions
// Makes it easy to modify form structure without touching HTML

const FormConfig = {
  sections: [
    {
      id: 'form-title',
      title: 'Profile & Dates',
      description: 'Basic context to anchor evaluation.',
      ariaLabel: 'Profile & Dates',
      fields: [
        {
          id: 'optStart',
          label: 'OPT Start',
          type: 'date',
          hint: 'YYYY-MM-DD'
        },
        {
          id: 'optEnd',
          label: 'OPT End',
          type: 'date',
          hint: 'YYYY-MM-DD'
        },
        {
          id: 'stemEligible',
          label: 'STEM Extension Eligible',
          type: 'select',
          options: [
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes' }
          ]
        },
        {
          id: 'hasMastersOrPhD',
          label: 'Highest Degree ≥ Master\'s',
          type: 'select',
          options: [
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes' }
          ]
        }
      ]
    },
    {
      title: 'H-1B Fit',
      description: 'Degree/role alignment and employer sponsorship.',
      ariaLabel: 'H-1B Fit',
      fields: [
        {
          id: 'degreeMajorMatch',
          label: 'Degree Matches Role',
          type: 'select',
          options: [
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes', selected: true }
          ]
        },
        {
          id: 'roleIsSpecialty',
          label: 'Specialty Occupation Role',
          type: 'select',
          options: [
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes', selected: true }
          ]
        },
        {
          id: 'employerSponsorship',
          label: 'Employer Will Sponsor',
          type: 'select',
          options: [
            { value: 'no', label: 'No', selected: true },
            { value: 'yes', label: 'Yes' }
          ]
        }
      ]
    },
    {
      title: 'Publications & Recognition',
      description: 'Signals for O-1A / EB-1A and supports NIW.',
      ariaLabel: 'Publications & Recognition',
      fields: [
        { id: 'papers', label: 'Peer-reviewed Papers', type: 'number', value: 0, min: 0 },
        { id: 'citations', label: 'Google Scholar Citations', type: 'number', value: 0, min: 0 },
        { id: 'patents', label: 'Patents Granted', type: 'number', value: 0, min: 0 },
        { id: 'intlAwards', label: 'International Awards', type: 'number', value: 0, min: 0 },
        { id: 'natAwards', label: 'National Awards', type: 'number', value: 0, min: 0 },
        { id: 'majorMedia', label: 'Major Media Mentions', type: 'number', value: 0, min: 0 },
        { id: 'peerReview', label: 'Judging / Peer Review Invites', type: 'number', value: 0, min: 0 },
        { id: 'selectiveMemberships', label: 'Selective Memberships', type: 'number', value: 0, min: 0 }
      ]
    },
    {
      title: 'Roles & Organization Stature',
      description: 'Supports critical role and compensation prongs.',
      ariaLabel: 'Roles & Organization Stature',
      fields: [
        { id: 'leadRoles', label: 'Leadership / Critical Roles Held', type: 'number', value: 0, min: 0 },
        {
          id: 'companyRep',
          label: 'Employer Reputation Level',
          type: 'select',
          options: [
            { value: 'local', label: 'Local' },
            { value: 'regional', label: 'Regional', selected: true },
            { value: 'national', label: 'National' },
            { value: 'international', label: 'International' }
          ]
        },
        {
          id: 'salaryPercentile',
          label: 'Compensation Percentile (approx)',
          type: 'number',
          value: 50,
          min: 0,
          max: 100,
          hint: 'Enter 0–100 (≥ 90 supports salary criterion)'
        }
      ]
    },
    {
      title: 'EB-2 NIW Signals',
      description: 'Used for National Interest Waiver track.',
      ariaLabel: 'NIW Signals',
      fields: [
        {
          id: 'endeavorImpact',
          label: 'Endeavor Impact Level',
          type: 'select',
          options: [
            { value: '0', label: 'Local' },
            { value: '1', label: 'Regional', selected: true },
            { value: '2', label: 'National' },
            { value: '3', label: 'International' }
          ]
        },
        { id: 'recommendationLetters', label: 'Recommendation Letters', type: 'number', value: 0, min: 0 },
        { id: 'teamLeadLetters', label: 'Team Lead / Executive Letters', type: 'number', value: 0, min: 0 },
        { id: 'grants', label: 'Grants Won', type: 'number', value: 0, min: 0 }
      ]
    }
  ],
  
  visaTracks: [
    {
      id: 'O1A',
      title: 'O-1A · Extraordinary Ability',
      description: 'Meet 3+ criteria with strong evidence.',
      open: true
    },
    {
      id: 'EB1A',
      title: 'EB-1A · Extraordinary Ability (Immigrant)',
      description: 'Sustained acclaim; typically 3+ criteria.'
    },
    {
      id: 'EB2NIW',
      title: 'EB-2 NIW · National Interest Waiver',
      description: 'Advanced degree; national importance; well-positioned.'
    },
    {
      id: 'H1B',
      title: 'H-1B · Specialty Occupation',
      description: 'Degree match + specialty role + employer sponsorship.'
    }
  ],
  
  heroStats: [
    { title: 'No Guesswork', description: 'Live scoring per track' },
    { title: 'Built for The Future', description: 'AI-friendly JSON export for LLMs' },
    { title: 'Fast Evaluation', description: 'Attorney Support Made Easier' }
  ]
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FormConfig;
}

