import fs from "fs";
import path from "path";

export const loadSpec = () => {
  const filePath = path.join(
    process.cwd(),
    "../.specify/specs/product-content.yaml"
  );
  return fs.readFileSync(filePath, "utf-8");
};
