// backend/utils/validate.js
import Ajv from "ajv";

const ajv = new Ajv();

export const validateInput = (data) => {
  const schema = {
    type: "object",
    properties: {
      name: { type: "string" },
      brand: { type: "string" },
      category: { type: "string" },
      language: { type: "string" },
      image: { type: "string" },
      prompt: { type: "string" },
    },
    required: ["name", "brand", "category", "language", "image"],
  };

  const validate = ajv.compile(schema);
  return validate(data);
};
