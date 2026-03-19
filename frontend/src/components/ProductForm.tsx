import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { type FormState } from "../types";

type ProductFormProps = {
  specInput: Record<string, any>;
  form: FormState;
  onFieldChange: (key: string, value: string) => void;
  onSubmit: () => void;
  loading: boolean;
  error?: string | null;
  success?: string | null;
};

export default function ProductForm({
  specInput,
  form,
  onFieldChange,
  onSubmit,
  loading,
  error,
  success,
}: ProductFormProps) {
  return (
    <Paper elevation={6} sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h6" gutterBottom>
        Product Details
      </Typography>

      <Stack spacing={2} mb={2}>
        {Object.keys(specInput).map((field) => (
          <TextField
            key={field}
            fullWidth
            variant="outlined"
            label={field}
            value={form[field] ?? ""}
            onChange={(e) => onFieldChange(field, e.target.value)}
          />
        ))}
      </Stack>

      <Box display="flex" justifyContent="center" alignItems="center" mt={2}>
        <Button
          onClick={onSubmit}
          variant="contained"
          size="large"
          disabled={loading}
          startIcon={
            loading ? <CircularProgress color="inherit" size={20} /> : null
          }
        >
          {loading ? "Generating..." : "Generate"}
        </Button>
      </Box>

      {error && (
        <Box sx={{ mt: 3, p: 2, bgcolor: "error.lighter", borderRadius: 2 }}>
          <Typography color="error.main">{error}</Typography>
        </Box>
      )}

      {success && (
        <Box sx={{ mt: 3, p: 2, bgcolor: "success.lighter", borderRadius: 2 }}>
          <Typography color="success.main">{success}</Typography>
        </Box>
      )}
    </Paper>
  );
}
