
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function MainLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F7F8FC",
      }}
    >
      {/* Left Navigation Sidebar */}
      <Sidebar />

      {/* Main Application Area */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
          minHeight: "100vh",
        }}
      >
        {/* Top Navigation Header */}
        <Header />

        {/* Page Content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            padding: { xs: 2, md: 3 },
            overflowY: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
