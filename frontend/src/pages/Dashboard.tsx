
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  BusinessRounded,
  GroupsRounded,
  TrendingUpRounded,
  CurrencyRupeeRounded,
  ArrowUpwardRounded,
  PhoneInTalkRounded,
  VideoCallRounded,
  MailOutlineRounded,
  AccessTimeRounded,
} from "@mui/icons-material";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import type { ChartOptions } from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
import type { ReactNode } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

// Demonstration data only.
// We will replace this with real CRM API data later.

const summaryCards = [
  {
    title: "Total Companies",
    value: "128",
    change: "+12.5%",
    description: "Compared to last month",
    icon: <BusinessRounded />,
    color: "#3267E9",
    background: "#EAF0FF",
  },
  {
    title: "Active Leads",
    value: "64",
    change: "+8.2%",
    description: "Compared to last month",
    icon: <GroupsRounded />,
    color: "#12A879",
    background: "#E5F8F1",
  },
  {
    title: "Open Opportunities",
    value: "18",
    change: "+5.4%",
    description: "Compared to last month",
    icon: <TrendingUpRounded />,
    color: "#A16AE8",
    background: "#F3EBFF",
  },
  {
    title: "Won Revenue",
    value: "₹12.8L",
    change: "+15.8%",
    description: "Compared to last month",
    icon: <CurrencyRupeeRounded />,
    color: "#E69A32",
    background: "#FFF4E3",
  },
];

const recentLeads = [
  {
    company: "Northstar Systems",
    contact: "Rahul Sharma",
    source: "Website",
    status: "Qualified",
    statusColor: "success" as const,
    owner: "RS",
  },
  {
    company: "Bluepeak Logistics",
    contact: "Priya Mehta",
    source: "Referral",
    status: "New",
    statusColor: "info" as const,
    owner: "PM",
  },
  {
    company: "Vertex Learning",
    contact: "Arjun Rao",
    source: "LinkedIn",
    status: "Contacted",
    statusColor: "warning" as const,
    owner: "AR",
  },
  {
    company: "GlobalEdge Solutions",
    contact: "Neha Kapoor",
    source: "Campaign",
    status: "Qualified",
    statusColor: "success" as const,
    owner: "NK",
  },
  {
    company: "Summit Technologies",
    contact: "Karan Patel",
    source: "Website",
    status: "New",
    statusColor: "info" as const,
    owner: "KP",
  },
];

const activities = [
  {
    title: "Call with Northstar Systems",
    subtitle: "Discuss project requirements",
    time: "10:30 AM",
    type: "Call",
    icon: <PhoneInTalkRounded />,
    color: "#3267E9",
    background: "#EAF0FF",
  },
  {
    title: "Meeting with Bluepeak Logistics",
    subtitle: "Initial business discussion",
    time: "12:00 PM",
    type: "Meeting",
    icon: <VideoCallRounded />,
    color: "#12A879",
    background: "#E5F8F1",
  },
  {
    title: "Send proposal to Vertex Learning",
    subtitle: "Software services proposal",
    time: "02:30 PM",
    type: "Email",
    icon: <MailOutlineRounded />,
    color: "#A16AE8",
    background: "#F3EBFF",
  },
];

const revenueData = {
  labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  datasets: [
    {
      label: "Revenue",
      data: [3.5, 5.2, 4.8, 7.5, 6.8, 9.2],
      borderColor: "#3267E9",
      backgroundColor: "rgba(50, 103, 233, 0.10)",
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBackgroundColor: "#FFFFFF",
      pointBorderColor: "#3267E9",
      pointBorderWidth: 2,
    },
  ],
};

const revenueOptions: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: "#17243D",
      padding: 12,
      displayColors: false,
      callbacks: {
        label: (context) => `Revenue: ₹${context.parsed.y}L`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: "#F0F2F6",
      },
      border: {
        display: false,
      },
      ticks: {
        color: "#98A2B3",
        callback: (value) => `₹${value}L`,
        font: {
          size: 11,
        },
      },
    },
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        color: "#98A2B3",
        font: {
          size: 11,
        },
      },
    },
  },
};

const leadSourceData = {
  labels: ["Website", "Referral", "LinkedIn", "Campaign"],
  datasets: [
    {
      data: [35, 25, 22, 18],
      backgroundColor: [
        "#3267E9",
        "#12A879",
        "#A16AE8",
        "#E9AC49",
      ],
      borderWidth: 0,
      hoverOffset: 5,
    },
  ],
};

const leadSourceOptions: ChartOptions<"doughnut"> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "72%",
  plugins: {
    legend: {
      display: false,
    },
  },
};

function SummaryCard({
  title,
  value,
  change,
  description,
  icon,
  color,
  background,
}: {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: ReactNode;
  color: string;
  background: string;
}) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #EAECF0",
        borderRadius: "14px",
        height: "100%",
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center"
          }}>
          <Typography
            sx={{ color: "#667085", fontSize: 13, fontWeight: 600 }}
          >
            {title}
          </Typography>

          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: "11px",
              backgroundColor: background,
              color: color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>
        </Stack>

        <Typography
          sx={{
            color: "#17243D",
            fontSize: 27,
            fontWeight: 800,
            mt: 1.7,
            letterSpacing: "-0.7px",
          }}
        >
          {value}
        </Typography>

        <Stack
          direction="row"
          spacing={0.5}
          sx={{
            alignItems: "center",
            mt: 1
          }}>
          <Chip
            icon={<ArrowUpwardRounded />}
            label={change}
            size="small"
            sx={{
              height: 22,
              color: "#12A879",
              backgroundColor: "#E5F8F1",
              fontWeight: 700,
              fontSize: 10,
              "& .MuiChip-icon": {
                color: "#12A879",
                fontSize: 13,
              },
            }}
          />

          <Typography sx={{ color: "#98A2B3", fontSize: 10 }}>
            {description}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <Box sx={{
      mb: 2
    }}>
      <Typography
        sx={{ fontSize: 16, fontWeight: 750, color: "#17243D" }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography sx={{ fontSize: 11, color: "#98A2B3", mt: 0.4 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default function Dashboard() {
  return (
    <Box sx={{ maxWidth: 1600, mx: "auto" }}>
      {/* Welcome Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: { xs: 21, md: 25 },
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            Welcome back, CRM User!
          </Typography>

          <Typography
            sx={{ color: "#98A2B3", fontSize: 13, mt: 0.5 }}
          >
            Here is an overview of your business performance.
          </Typography>
        </Box>

        <Chip
          label="Demonstration Data"
          color="info"
          variant="outlined"
          size="small"
        />
      </Box>

      {/* Summary Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            xl: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {summaryCards.map((card) => (
          <SummaryCard key={card.title} {...card} />
        ))}
      </Box>

      {/* Charts Section */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1.65fr 1fr",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {/* Revenue Chart */}
        <Card
          elevation={0}
          sx={{
            border: "1px solid #EAECF0",
            borderRadius: "14px",
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <SectionHeading
              title="Revenue Overview"
              subtitle="Illustrative monthly revenue (₹ Lakhs)"
            />

            <Box sx={{ height: 260 }}>
              <Line data={revenueData} options={revenueOptions} />
            </Box>
          </CardContent>
        </Card>

        {/* Lead Sources */}
        <Card
          elevation={0}
          sx={{
            border: "1px solid #EAECF0",
            borderRadius: "14px",
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <SectionHeading
              title="Lead Sources"
              subtitle="Illustrative distribution of enquiries"
            />

            <Box
              sx={{
                height: 175,
                position: "relative",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Doughnut
                data={leadSourceData}
                options={leadSourceOptions}
              />

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  pointerEvents: "none",
                }}
              >
                <Typography
                  sx={{ fontSize: 25, fontWeight: 800, color: "#17243D" }}
                >
                  100%
                </Typography>
                <Typography sx={{ fontSize: 10, color: "#98A2B3" }}>
                  Leads
                </Typography>
              </Box>
            </Box>

            <Stack spacing={1.3} sx={{
              mt: 2
            }}>
              {leadSourceData.labels.map((label, index) => (
                <Stack
                  key={label}
                  direction="row"
                  sx={{
                    alignItems: "center",
                    justifyContent: "space-between"
                  }}>
                  <Stack direction="row" spacing={1} sx={{
                    alignItems: "center"
                  }}>
                    <Box
                      sx={{
                        width: 9,
                        height: 9,
                        borderRadius: "50%",
                        backgroundColor:
                          leadSourceData.datasets[0].backgroundColor[index],
                      }}
                    />
                    <Typography sx={{ fontSize: 11, color: "#667085" }}>
                      {label}
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{ fontSize: 11, color: "#344054", fontWeight: 700 }}
                  >
                    {leadSourceData.datasets[0].data[index]}%
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>

      {/* Recent Leads and Activities */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            xl: "1.65fr 1fr",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {/* Recent Leads */}
        <Card
          elevation={0}
          sx={{
            border: "1px solid #EAECF0",
            borderRadius: "14px",
            minWidth: 0,
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <SectionHeading
              title="Recent Business Leads"
              subtitle="Latest enquiries registered in the CRM"
            />

            <TableContainer sx={{ overflowX: "auto" }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#F8F9FC" }}>
                    {["Company", "Source", "Status", "Owner"].map(
                      (heading) => (
                        <TableCell
                          key={heading}
                          sx={{
                            color: "#98A2B3",
                            fontSize: 10,
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                            borderBottom: "1px solid #EAECF0",
                          }}
                        >
                          {heading}
                        </TableCell>
                      )
                    )}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {recentLeads.map((lead) => (
                    <TableRow key={lead.company} hover>
                      <TableCell sx={{ py: 1.7 }}>
                        <Typography
                          sx={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#344054",
                          }}
                        >
                          {lead.company}
                        </Typography>

                        <Typography
                          sx={{ fontSize: 10, color: "#98A2B3", mt: 0.3 }}
                        >
                          {lead.contact}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ fontSize: 10, color: "#667085" }}>
                        {lead.source}
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={lead.status}
                          color={lead.statusColor}
                          size="small"
                          sx={{
                            height: 22,
                            fontSize: 9,
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>

                      <TableCell>
                        <Avatar
                          sx={{
                            width: 27,
                            height: 27,
                            fontSize: 10,
                            fontWeight: 700,
                            color: "#2457D6",
                            backgroundColor: "#EAF0FF",
                          }}
                        >
                          {lead.owner}
                        </Avatar>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Upcoming Activities */}
        <Card
          elevation={0}
          sx={{
            border: "1px solid #EAECF0",
            borderRadius: "14px",
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <SectionHeading
              title="Upcoming Activities"
              subtitle="Scheduled client interactions"
            />

            <Stack spacing={2.3}>
              {activities.map((activity, index) => (
                <Box key={activity.title}>
                  <Stack direction="row" spacing={1.5} sx={{
                    alignItems: "flex-start"
                  }}>
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 38,
                        height: 38,
                        color: activity.color,
                        backgroundColor: activity.background,
                      }}
                    >
                      {activity.icon}
                    </Avatar>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#344054",
                        }}
                      >
                        {activity.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 10,
                          color: "#98A2B3",
                          mt: 0.4,
                        }}
                      >
                        {activity.subtitle}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{
                          alignItems: "center",
                          mt: 0.8
                        }}>
                        <AccessTimeRounded
                          sx={{ fontSize: 12, color: "#98A2B3" }}
                        />

                        <Typography
                          sx={{ fontSize: 10, color: "#667085" }}
                        >
                          {activity.time}
                        </Typography>

                        <Chip
                          label={activity.type}
                          size="small"
                          sx={{
                            height: 19,
                            fontSize: 9,
                            backgroundColor: "#F2F4F7",
                            color: "#667085",
                          }}
                        />
                      </Stack>
                    </Box>
                  </Stack>

                  {index !== activities.length - 1 && (
                    <Divider sx={{ mt: 2, borderColor: "#F0F1F5" }} />
                  )}
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
