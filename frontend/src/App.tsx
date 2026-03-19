import { useMemo, useState, type ChangeEvent } from "react";
import axios from "axios";
import spec from "../../.specify/specs/product-content.json";
import { Box, Container, Paper, Typography } from "@mui/material";
import ProductForm from "./components/ProductForm";
import DesignUploadCard from "./components/DesignUploadCard";
import ResultTabs from "./components/ResultTabs";
import type { FormState, GeneratedData } from "./types";

function App() {
  const [form, setForm] = useState<FormState>({});
  const [designFile, setDesignFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [resultTab, setResultTab] = useState(0);
  const [generated, setGenerated] = useState<GeneratedData>({
    description: "",
    title: "",
    tags: "",
  });

  const previewUrl = useMemo(() => {
    if (!designFile) return null;
    return URL.createObjectURL(designFile);
  }, [designFile]);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result !== "string")
          return reject(new Error("Failed to convert file to base64"));
        resolve(result);
      };
      reader.onerror = () => reject(new Error("Error reading file"));
      reader.readAsDataURL(file);
    });

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setSuccess(null);

    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setDesignFile(null);
      return;
    }

    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setDesignFile(null);
      setError("File size exceeds 10MB. Please choose a smaller file.");
      return;
    }

    setDesignFile(file);
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    if (!designFile) {
      setError("Please upload a design file before submitting.");
      return;
    }

    setLoading(true);

    try {
      const image = await fileToBase64(designFile);
      const payload = {
        ...form,
        image,
      };

      const res = await axios.post("http://localhost:3000/generate", payload, {
        headers: { "Content-Type": "application/json" },
      });

      const message =
        res.data?.message ?? "Generation request received successfully.";
      setSuccess(message);

      setGenerated({
        description: res.data?.description ?? "",
        title: res.data?.title ?? "",
        tags: Array.isArray(res.data?.tags)
          ? res.data.tags.join(", ")
          : (res.data?.tags ?? ""),
      });
    } catch (uploadError) {
      console.error(uploadError);
      setError("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 6,
        px: 2,
        background:
          "linear-gradient(135deg, #e3f2fd 0%, #ffffff 45%, #f4f6f8 100%)",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 3, textAlign: "center" }}>
          <Typography variant="h3" component="h1" fontWeight={700} gutterBottom>
            AI Product Generator
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Create your product description from inputs and upload a design
            file.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <ProductForm
              specInput={spec.input}
              form={form}
              onFieldChange={handleChange}
              onSubmit={handleSubmit}
              loading={loading}
              error={error}
              success={success}
            />
            <ResultTabs
              resultTab={resultTab}
              setResultTab={setResultTab}
              generated={generated}
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Paper elevation={6} sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Generated Output
              </Typography>
              <DesignUploadCard
                previewUrl={previewUrl}
                onUpload={handleUpload}
              />
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default App;
