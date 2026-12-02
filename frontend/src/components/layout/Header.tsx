
import { useState } from "react";

import {
  Avatar,
  Badge,
  Box,
  Divider,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  SearchRounded,
  NotificationsNoneRounded,
  KeyboardArrowDownRounded,
  AccountCircleRounded,
} from "@mui/icons-material";

import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/companies": "Companies",
  "/contacts": "Contacts",
  "/leads": "Leads",
  "/opportunities": "Opportunities",
  "/activities": "Activities",
  "/proposals": "Proposals",
  "/support": "Customer Support",
  "/employees": "Employees",
  "/reports": "Reports",
  "/ai-assistant": "AI Assistant",
};

export default function Header() {
  const location = useLocation();

  const currentTitle =
    pageTitles[location.pathname] ?? "CRM Workspace";

  const [notificationAnchor, setNotificationAnchor] =
    useState<HTMLElement | null>(null);

  const [profileAnchor, setProfileAnchor] =
    useState<HTMLElement | null>(null);

  const [searchText, setSearchText] = useState("");

  const openNotifications = (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setNotificationAnchor(event.currentTarget);
  };

  const openProfile = (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setProfileAnchor(event.currentTarget);
  };

  const closeMenus = () => {
    setNotificationAnchor(null);
    setProfileAnchor(null);
  };

  return (
    <Box
      component="header"
      sx={{
        height: 76,
        width: "100%",
        px: { xs: 2, md: 3 },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #EAECF0",
        boxSizing: "border-box",
        gap: 2,
      }}
    >
      {/* Page Title */}
      <Box>
        <Typography
          sx={{
            fontSize: 20,
            fontWeight: 750,
            color: "#17243D",
            letterSpacing: "-0.4px",
          }}
        >
          {currentTitle}
        </Typography>

        <Typography
          sx={{
            fontSize: 12,
            color: "#98A2B3",
            mt: 0.3,
          }}
        >
          AI SAMRAT / {currentTitle}
        </Typography>
      </Box>

      {/* Right Side Actions */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: { xs: 1, md: 2 },
        }}
      >
        {/* Search Bar */}
        <TextField
          size="small"
          value={searchText}
          onChange={(event) =>
            setSearchText(event.target.value)
          }
          placeholder="Search CRM..."
          sx={{
            width: { xs: 145, sm: 230 },
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#F8F9FC",
              borderRadius: "9px",
              fontSize: 13,
              height: 40,
            },
            "& fieldset": {
              borderColor: "#EAECF0",
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded
                    sx={{
                      color: "#98A2B3",
                      fontSize: 20,
                    }}
                  />
                </InputAdornment>
              ),
            }
          }}
        />

        {/* Notification Button */}
        <Tooltip title="Notifications">
          <IconButton
            onClick={openNotifications}
            aria-label="Open notifications"
            sx={{
              color: "#667085",
              backgroundColor: "#F8F9FC",
              width: 40,
              height: 40,
            }}
          >
            <Badge
              variant="dot"
              color="error"
              overlap="circular"
            >
              <NotificationsNoneRounded />
            </Badge>
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={notificationAnchor}
          open={Boolean(notificationAnchor)}
          onClose={closeMenus}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 14
              }}>
              Notifications
            </Typography>
          </Box>

          <Divider />

          <MenuItem
            disabled
            sx={{ fontSize: 12, py: 2 }}
          >
            No notifications yet
          </MenuItem>
        </Menu>

        {/* Profile */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            pl: { xs: 0, sm: 1.5 },
            borderLeft: { xs: "none", sm: "1px solid #EAECF0" },
          }}
        >
          <Tooltip title="Account">
            <IconButton
              onClick={openProfile}
              aria-label="Open account menu"
              sx={{ p: 0.3 }}
            >
              <Avatar
                sx={{
                  width: 37,
                  height: 37,
                  backgroundColor: "#E9EEFF",
                  color: "#2457D6",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                AS
              </Avatar>
            </IconButton>
          </Tooltip>

          <Box
            sx={{
              display: { xs: "none", sm: "block" },
              minWidth: 90,
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 700,
                color: "#344054",
              }}
            >
              CRM User
            </Typography>

            <Typography
              sx={{
                fontSize: 10,
                color: "#98A2B3",
              }}
            >
              Workspace Preview
            </Typography>
          </Box>

          <IconButton
            onClick={openProfile}
            size="small"
            aria-label="Open account options"
          >
            <KeyboardArrowDownRounded
              sx={{ color: "#98A2B3" }}
            />
          </IconButton>
        </Box>

        <Menu
          anchorEl={profileAnchor}
          open={Boolean(profileAnchor)}
          onClose={closeMenus}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <MenuItem
            disabled
            sx={{ fontSize: 12 }}
          >
            <AccountCircleRounded
              sx={{ mr: 1, fontSize: 18 }}
            />
            Profile settings – Coming soon
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}
