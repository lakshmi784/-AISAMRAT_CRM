
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  DashboardRounded,
  BusinessRounded,
  PeopleAltRounded,
  PersonSearchRounded,
  TrendingUpRounded,
  EventNoteRounded,
  DescriptionRounded,
  SupportAgentRounded,
  GroupsRounded,
  BarChartRounded,
  SmartToyRounded,
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

const DRAWER_WIDTH = 260;

type MenuItem = {
  label: string;
  path: string;
  icon: ReactNode;
};

const mainMenu: MenuItem[] = [
  { label: "Dashboard", path: "/", icon: <DashboardRounded /> },
  { label: "Companies", path: "/companies", icon: <BusinessRounded /> },
  { label: "Contacts", path: "/contacts", icon: <PeopleAltRounded /> },
  { label: "Leads", path: "/leads", icon: <PersonSearchRounded /> },
  { label: "Opportunities", path: "/opportunities", icon: <TrendingUpRounded /> },
  { label: "Activities", path: "/activities", icon: <EventNoteRounded /> },
  { label: "Proposals", path: "/proposals", icon: <DescriptionRounded /> },
  { label: "Customer Support", path: "/support", icon: <SupportAgentRounded /> },
];

const managementMenu: MenuItem[] = [
  { label: "Employees", path: "/employees", icon: <GroupsRounded /> },
  { label: "Reports", path: "/reports", icon: <BarChartRounded /> },
  { label: "AI Assistant", path: "/ai-assistant", icon: <SmartToyRounded /> },
];

function NavigationSection({
  title,
  items,
}: {
  title: string;
  items: MenuItem[];
}) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography
        sx={{
          fontSize: 10,
          fontWeight: 700,
          color: "#98A2B3",
          letterSpacing: 1.2,
          px: 1.5,
          mb: 1,
        }}
      >
        {title}
      </Typography>

      <List disablePadding>
        {items.map((item) => {
          const selected =
            location.pathname === item.path ||
            (item.path === "/" && location.pathname === "/dashboard");

          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: "9px",
                mb: 0.5,
                minHeight: 44,
                px: 1.5,
                color: selected ? "#2457D6" : "#667085",

                "& .MuiListItemIcon-root": {
                  minWidth: 38,
                  color: selected ? "#2457D6" : "#8A94A6",
                },

                "&.Mui-selected": {
                  backgroundColor: "#EAF0FF",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "#E3EBFF",
                },

                "&:hover": {
                  backgroundColor: "#F5F7FB",
                },
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>

              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 13,
                      fontWeight: selected ? 700 : 500,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          borderRight: "1px solid #EAECF0",
          backgroundColor: "#FFFFFF",
          px: 2,
          py: 2.5,
        },
      }}
    >
      {/* Company Branding */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 1,
          mb: 4,
        }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "12px",
            background: "linear-gradient(135deg, #3568E8, #1745B5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
          }}
        >
          <AutoAwesomeRounded />
        </Box>

        <Box>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: 17,
              color: "#17243D",
              letterSpacing: 0.4,
            }}
          >
            AI SAMRAT
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: "#98A2B3",
              letterSpacing: 1,
              fontWeight: 600,
            }}
          >
            CRM PORTAL
          </Typography>
        </Box>
      </Box>

      <NavigationSection title="WORKSPACE" items={mainMenu} />

      <Divider sx={{ borderColor: "#F0F1F5", mb: 2.5 }} />

      <NavigationSection title="MANAGEMENT" items={managementMenu} />

      {/* Bottom Information */}
      <Box sx={{ mt: "auto", px: 1, pt: 3 }}>
        <Box
          sx={{
            p: 1.8,
            backgroundColor: "#F3F6FF",
            borderRadius: "12px",
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: "#2457D6",
              mb: 0.5,
            }}
          >
            AI SAMRAT CRM
          </Typography>

          <Typography
            sx={{
              fontSize: 11,
              color: "#667085",
              lineHeight: 1.6,
            }}
          >
            Manage your business relationships in one place.
          </Typography>
        </Box>

        <Typography
          sx={{
            textAlign: "center",
            fontSize: 10,
            color: "#ADB5C2",
            mt: 2,
          }}
        >
          Version 1.0.0
        </Typography>
      </Box>
    </Drawer>
  );
}
