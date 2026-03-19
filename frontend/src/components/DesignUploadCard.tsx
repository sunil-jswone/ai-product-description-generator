import React from "react";
import { Box, Card, CardContent, Input, Typography } from "@mui/material";

type DesignUploadCardProps = {
  previewUrl: string | null;
  onUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function DesignUploadCard({
  previewUrl,
  onUpload,
}: DesignUploadCardProps) {
  return (
    <Card
      variant="outlined"
      sx={{ p: 2, border: "1px dashed", borderColor: "grey.400", mb: 2 }}
    >
      <CardContent>
        <Typography variant="subtitle1" gutterBottom>
          Upload Product Design
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          PNG, JPG, SVG; max 10MB.
        </Typography>
        <Input
          type="file"
          onChange={onUpload}
          inputProps={{ accept: "image/*" }}
        />

        {previewUrl ? (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Preview
            </Typography>
            <Box
              component="img"
              src={previewUrl}
              alt="Design preview"
              sx={{
                width: "100%",
                maxHeight: 300,
                objectFit: "contain",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "grey.300",
              }}
            />
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            No design uploaded yet.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
