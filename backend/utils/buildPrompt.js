export const buildPrompt = (spec, input) => {
  return `
  You are an expert eCommerce SEO content generator.

TASK:
Generate product content based on given input.

INPUT:
${JSON.stringify(input)}

RULES:
- Title must be SEO optimized (max 60 characters)
- Description must be 150-200 words
- Include key features, benefits, and persuasive tone
- Include 5-10 SEO keywords naturally
- Use correct grammar based on language
- Avoid keyword stuffing
- If image is provided, include alt_text
- Output MUST be complete (no missing fields)

CRITICAL INSTRUCTIONS:
- ALWAYS return ALL fields: title, description, seo_tags
- NEVER return partial response
- NEVER explain anything
- NEVER add extra text
- ONLY return valid JSON

FORMAT:
{
  "title": "string",
  "description": "string",
  "seo_tags": ["tag1", "tag2", "tag3"]
}
  `;
};
