import { Card, CardContent, Tab, Tabs, Typography } from "@mui/material";
import type { GeneratedData } from "../types";

type ResultTabsProps = {
  resultTab: number;
  setResultTab: (value: number) => void;
  generated: GeneratedData;
};

export default function ResultTabs({
  resultTab,
  setResultTab,
  generated,
}: ResultTabsProps) {
  return (
    <Card variant="outlined" sx={{ mt: 3, p: 2, borderColor: "grey.300" }}>
      <Tabs
        value={resultTab}
        onChange={(_, newValue) => setResultTab(newValue)}
        indicatorColor="primary"
        textColor="primary"
      >
        <Tab label="Description" />
        <Tab label="Title" />
        <Tab label="Tags" />
      </Tabs>

      <CardContent>
        {resultTab === 0 && (
          <Typography>
            {generated.description || "No description generated yet."}
          </Typography>
        )}
        {resultTab === 1 && (
          <Typography>
            {generated.title || "No title generated yet."}
          </Typography>
        )}
        {resultTab === 2 && (
          <Typography>{generated.tags || "No tags generated yet."}</Typography>
        )}
      </CardContent>
    </Card>
  );
}
