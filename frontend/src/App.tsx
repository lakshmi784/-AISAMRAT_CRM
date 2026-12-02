
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Box, Paper, Typography } from "@mui/material";

import MainLayout from "./components/layout/MainLayout";

import Dashboard from "./pages/Dashboard";
import Companies from "./pages/Companies";
import Contacts from "./pages/Contacts";
import Leads from "./pages/Leads";
import Opportunities from "./pages/Opportunities";
import Activities from "./pages/Activities";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto" }}>
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #EAECF0",
          borderRadius: "14px",
          p: { xs: 3, md: 5 },
          minHeight: 300,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: 23,
            fontWeight: 800,
            color: "#17243D",
            mb: 1,
          }}
        >
          {title}
        </Typography>

        <Typography sx={{ color: "#98A2B3", fontSize: 13 }}>
          This module is under development.
        </Typography>

        <Typography
          sx={{
            color: "#2457D6",
            fontSize: 12,
            mt: 2,
          }}
        >
          AI SAMRAT CRM – Version 1.0
        </Typography>
      </Paper>
    </Box>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="dashboard" element={<Dashboard />} />

          <Route path="companies" element={<Companies />} />

          <Route path="contacts" element={<Contacts />} />

          <Route path="leads" element={<Leads />} />

          <Route path="opportunities" element={<Opportunities />} />

          <Route path="activities" element={<Activities />} />

          <Route
            path="proposals"
            element={<PlaceholderPage title="Proposals" />}
          />

          <Route
            path="support"
            element={<PlaceholderPage title="Customer Support" />}
          />

          <Route
            path="employees"
            element={<PlaceholderPage title="Employee Management" />}
          />

          <Route
            path="reports"
            element={<PlaceholderPage title="Reports & Analytics" />}
          />

          <Route
            path="ai-assistant"
            element={<PlaceholderPage title="AI Business Assistant" />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
