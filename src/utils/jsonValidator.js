export const validateCaseForgeJson = (data) => {
  const required = [
    'caseForgeVersion',
    'exportedAt',
    'subject',
    'caseTitle',
    'storyline',
    'learningOutcomes',
    'learningOutcomeDescriptions',
    'caseDescription',
    'exhibits',
    'inputItems',
    'rubrics'
  ];
  const missing = required.filter((key) => !(key in data));
  return { valid: missing.length === 0, missing };
};
