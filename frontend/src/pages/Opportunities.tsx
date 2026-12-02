
import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  SearchRounded,
  TrendingUpRounded,
  CurrencyRupeeRounded,
  BusinessRounded,
  EditRounded,
  DeleteOutlineRounded,
  CloseRounded,
  EventRounded,
} from "@mui/icons-material";

type OpportunityStage =
  | "Prospecting"
  | "Qualification"
  | "Proposal"
  | "Negotiation"
  | "Won"
  | "Lost";

interface Opportunity {
  id: number;
  title: string;
  company: string;
  contact: string;
  owner: string;
  value: number;
  stage: OpportunityStage;
  probability: number;
  expectedCloseDate: string;
}

const companyOptions = [
  "Northstar Systems",
  "Bluepeak Logistics",
  "Vertex Learning",
  "GlobalEdge Solutions",
  "Summit Technologies",
  "Brightwave Enterprises",
];

const employeeOptions = [
  "Anita Rao",
  "Rahul Kumar",
  "Megha Shah",
  "Arjun Reddy",
];

const stageOptions: OpportunityStage[] = [
  "Prospecting",
  "Qualification",
  "Proposal",
  "Negotiation",
  "Won",
  "Lost",
];

const initialOpportunities: Opportunity[] = [
  {
    id: 1,
    title: "Enterprise Software Development",
    company: "Northstar Systems",
    contact: "Rahul Sharma",
    owner: "Anita Rao",
    value: 850000,
    stage: "Negotiation",
    probability: 80,
    expectedCloseDate: "2026-12-20",
  },
  {
    id: 2,
    title: "Business Technology Solution",
    company: "Bluepeak Logistics",
    contact: "Priya Mehta",
    owner: "Rahul Kumar",
    value: 450000,
    stage: "Proposal",
    probability: 65,
    expectedCloseDate: "2027-01-15",
  },
  {
    id: 3,
    title: "Corporate Learning Platform",
    company: "Vertex Learning",
    contact: "Arjun Rao",
    owner: "Megha Shah",
    value: 620000,
    stage: "Qualification",
    probability: 45,
    expectedCloseDate: "2027-02-10",
  },
  {
    id: 4,
    title: "IT Consulting Services",
    company: "GlobalEdge Solutions",
    contact: "Neha Kapoor",
    owner: "Anita Rao",
    value: 300000,
    stage: "Prospecting",
    probability: 20,
    expectedCloseDate: "2027-02-28",
  },
  {
    id: 5,
    title: "Technology Implementation",
    company: "Summit Technologies",
    contact: "Karan Patel",
    owner: "Arjun Reddy",
    value: 750000,
    stage: "Won",
    probability: 100,
    expectedCloseDate: "2026-11-25",
  },
  {
    id: 6,
    title: "Enterprise Consulting Project",
    company: "Brightwave Enterprises",
    contact: "Ananya Reddy",
    owner: "Rahul Kumar",
    value: 250000,
    stage: "Lost",
    probability: 0,
    expectedCloseDate: "2026-11-20",
  },
];

const emptyForm = {
  title: "",
  company: "",
  contact: "",
  owner: "",
  value: "",
  stage: "Prospecting" as OpportunityStage,
  probability: "20",
  expectedCloseDate: "",
};

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

function getStageColor(stage: OpportunityStage) {
  switch (stage) {
    case "Prospecting":
      return "default" as const;
    case "Qualification":
      return "info" as const;
    case "Proposal":
      return "warning" as const;
    case "Negotiation":
      return "secondary" as const;
    case "Won":
      return "success" as const;
    case "Lost":
      return "error" as const;
  }
}

function SummaryCard({
  title,
  value,
  icon,
  color,
  background,
}: {
  title: string;
  value: string;
  icon: ReactNode;
  color: string;
  background: string;
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid #EAECF0",
        borderRadius: "13px",
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 12, color: "#667085" }}>
              {title}
            </Typography>

            <Typography
              sx={{
                fontSize: 23,
                fontWeight: 800,
                color: "#17243D",
                mt: 1,
              }}
            >
              {value}
            </Typography>
          </Box>

          <Avatar
            variant="rounded"
            sx={{
              width: 43,
              height: 43,
              color,
              backgroundColor: background,
              borderRadius: "11px",
            }}
          >
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function Opportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(
    initialOpportunities
  );

  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const activeOpportunities = opportunities.filter(
    (item) => item.stage !== "Won" && item.stage !== "Lost"
  );

  const pipelineValue = activeOpportunities.reduce(
    (total, item) => total + item.value,
    0
  );

  const wonRevenue = opportunities
    .filter((item) => item.stage === "Won")
    .reduce((total, item) => total + item.value, 0);

  const wonDeals = opportunities.filter(
    (item) => item.stage === "Won"
  ).length;

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const searchText = [
        item.title,
        item.company,
        item.contact,
        item.owner,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStage =
        stageFilter === "All" || item.stage === stageFilter;

      return matchesSearch && matchesStage;
    });
  }, [opportunities, search, stageFilter]);

  const openAddDialog = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEditDialog = (item: Opportunity) => {
    setEditingId(item.id);

    setForm({
      title: item.title,
      company: item.company,
      contact: item.contact,
      owner: item.owner,
      value: String(item.value),
      stage: item.stage,
      probability: String(item.probability),
      expectedCloseDate: item.expectedCloseDate,
    });

    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = Number(form.value);
    const probability = Number(form.probability);

    if (
      !Number.isFinite(value) ||
      value <= 0 ||
      !Number.isFinite(probability) ||
      probability < 0 ||
      probability > 100
    ) {
      window.alert("Enter a valid deal value and probability between 0 and 100.");
      return;
    }

    const opportunityData: Opportunity = {
      id: editingId ?? Date.now(),
      title: form.title.trim(),
      company: form.company,
      contact: form.contact.trim(),
      owner: form.owner,
      value,
      stage: form.stage,
      probability,
      expectedCloseDate: form.expectedCloseDate,
    };

    if (editingId !== null) {
      setOpportunities((previous) =>
        previous.map((item) =>
          item.id === editingId ? opportunityData : item
        )
      );
    } else {
      setOpportunities((previous) => [
        opportunityData,
        ...previous,
      ]);
    }

    closeDialog();
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this opportunity?"
    );

    if (confirmed) {
      setOpportunities((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  return (
    <Box sx={{ maxWidth: 1600, mx: "auto" }}>
      {/* Page Heading */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 24,
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            Sales Opportunities
          </Typography>

          <Typography
            sx={{ fontSize: 12, color: "#98A2B3", mt: 0.5 }}
          >
            Track potential deals, revenue and sales progress.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddRounded />}
          onClick={openAddDialog}
          sx={{
            backgroundColor: "#3267E9",
            borderRadius: "9px",
            px: 2.5,
            py: 1.1,
            textTransform: "none",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#2455CD",
              boxShadow: "none",
            },
          }}
        >
          Add Opportunity
        </Button>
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
        <SummaryCard
          title="Total Opportunities"
          value={String(opportunities.length)}
          icon={<TrendingUpRounded />}
          color="#3267E9"
          background="#EAF0FF"
        />

        <SummaryCard
          title="Active Pipeline Value"
          value={formatCurrency(pipelineValue)}
          icon={<CurrencyRupeeRounded />}
          color="#A16AE8"
          background="#F3EBFF"
        />

        <SummaryCard
          title="Won Revenue"
          value={formatCurrency(wonRevenue)}
          icon={<BusinessRounded />}
          color="#12A879"
          background="#E5F8F1"
        />

        <SummaryCard
          title="Won Deals"
          value={String(wonDeals)}
          icon={<EventRounded />}
          color="#E69A32"
          background="#FFF4E3"
        />
      </Box>

      {/* Opportunity Table */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid #EAECF0",
          borderRadius: "14px",
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          {/* Search and Filter */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "stretch", lg: "center" },
              flexDirection: { xs: "column", lg: "row" },
              gap: 2,
              mb: 2.5,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 750,
                  color: "#17243D",
                }}
              >
                All Opportunities
              </Typography>

              <Typography
                sx={{ fontSize: 11, color: "#98A2B3", mt: 0.4 }}
              >
                {filteredOpportunities.length} opportunities displayed
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1.5,
              }}
            >
              <TextField
                size="small"
                placeholder="Search opportunities..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                sx={{
                  minWidth: 220,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRounded
                          sx={{ color: "#98A2B3", fontSize: 19 }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <TextField
                select
                size="small"
                value={stageFilter}
                onChange={(event) => setStageFilter(event.target.value)}
                sx={{
                  minWidth: 155,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
              >
                <MenuItem value="All">All Stages</MenuItem>

                {stageOptions.map((stage) => (
                  <MenuItem key={stage} value={stage}>
                    {stage}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          </Box>

          {/* Opportunities Table */}
          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 1050 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F8F9FC" }}>
                  {[
                    "OPPORTUNITY",
                    "COMPANY",
                    "DEAL VALUE",
                    "STAGE",
                    "PROBABILITY",
                    "EXPECTED CLOSE",
                    "OWNER",
                    "ACTIONS",
                  ].map((heading) => (
                    <TableCell
                      key={heading}
                      sx={{
                        fontSize: 10,
                        fontWeight: 750,
                        color: "#98A2B3",
                        whiteSpace: "nowrap",
                        py: 1.8,
                      }}
                    >
                      {heading}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredOpportunities.map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell sx={{ py: 1.8 }}>
                      <Typography
                        sx={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#344054",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 10,
                          color: "#98A2B3",
                          mt: 0.4,
                        }}
                      >
                        {item.contact}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.8,
                        }}
                      >
                        <BusinessRounded
                          sx={{ fontSize: 16, color: "#98A2B3" }}
                        />

                        <Typography
                          sx={{
                            fontSize: 11,
                            color: "#667085",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.company}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#344054",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {formatCurrency(item.value)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={item.stage}
                        color={getStageColor(item.stage)}
                        size="small"
                        sx={{
                          height: 23,
                          fontSize: 10,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <Box
                          sx={{
                            width: 45,
                            height: 6,
                            backgroundColor: "#EAECF0",
                            borderRadius: 5,
                            overflow: "hidden",
                          }}
                        >
                          <Box
                            sx={{
                              width: `${item.probability}%`,
                              height: "100%",
                              backgroundColor: "#3267E9",
                              borderRadius: 5,
                            }}
                          />
                        </Box>

                        <Typography
                          sx={{ fontSize: 10, color: "#667085" }}
                        >
                          {item.probability}%
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell
                      sx={{
                        fontSize: 10,
                        color: "#667085",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.expectedCloseDate}
                    </TableCell>

                    <TableCell
                      sx={{
                        fontSize: 10,
                        color: "#667085",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.owner}
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: "flex", gap: 0.3 }}>
                        <Tooltip title="Edit opportunity">
                          <IconButton
                            size="small"
                            onClick={() => openEditDialog(item)}
                          >
                            <EditRounded
                              sx={{ fontSize: 17, color: "#3267E9" }}
                            />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete opportunity">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(item.id)}
                          >
                            <DeleteOutlineRounded
                              sx={{ fontSize: 17, color: "#E05252" }}
                            />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredOpportunities.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                      <TrendingUpRounded
                        sx={{ fontSize: 35, color: "#C2CAD6", mb: 1 }}
                      />

                      <Typography sx={{ fontSize: 13, color: "#667085" }}>
                        No opportunities found.
                      </Typography>

                      <Typography sx={{ fontSize: 11, color: "#98A2B3" }}>
                        Try another filter or register a new opportunity.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add / Edit Opportunity Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="md"
      >
        <Box component="form" onSubmit={handleSubmit}>
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 19,
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            {editingId !== null
              ? "Edit Opportunity"
              : "Create New Opportunity"}

            <IconButton onClick={closeDialog} size="small">
              <CloseRounded />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: 2,
                pt: 1,
              }}
            >
              <TextField
                fullWidth
                required
                label="Opportunity Name"
                placeholder="Enter deal name"
                value={form.title}
                onChange={(event) =>
                  setForm({ ...form, title: event.target.value })
                }
              />

              <TextField
                select
                fullWidth
                required
                label="Company"
                value={form.company}
                onChange={(event) =>
                  setForm({ ...form, company: event.target.value })
                }
              >
                {companyOptions.map((company) => (
                  <MenuItem key={company} value={company}>
                    {company}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                required
                label="Contact Person"
                value={form.contact}
                onChange={(event) =>
                  setForm({ ...form, contact: event.target.value })
                }
              />

              <TextField
                select
                fullWidth
                required
                label="Assigned Employee"
                value={form.owner}
                onChange={(event) =>
                  setForm({ ...form, owner: event.target.value })
                }
              >
                {employeeOptions.map((employee) => (
                  <MenuItem key={employee} value={employee}>
                    {employee}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                required
                type="number"
                label="Estimated Deal Value (INR)"
                value={form.value}
                onChange={(event) =>
                  setForm({ ...form, value: event.target.value })
                }
                slotProps={{
                  htmlInput: {
                    min: 1,
                    step: 1000,
                  },
                }}
              />

              <TextField
                select
                fullWidth
                label="Sales Stage"
                value={form.stage}
                onChange={(event) =>
                  setForm({
                    ...form,
                    stage: event.target.value as OpportunityStage,
                  })
                }
              >
                {stageOptions.map((stage) => (
                  <MenuItem key={stage} value={stage}>
                    {stage}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                required
                type="number"
                label="Win Probability (%)"
                value={form.probability}
                onChange={(event) =>
                  setForm({ ...form, probability: event.target.value })
                }
                slotProps={{
                  htmlInput: {
                    min: 0,
                    max: 100,
                  },
                }}
              />

              <TextField
                fullWidth
                required
                type="date"
                label="Expected Closing Date"
                value={form.expectedCloseDate}
                onChange={(event) =>
                  setForm({
                    ...form,
                    expectedCloseDate: event.target.value,
                  })
                }
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
            </Box>
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button
              onClick={closeDialog}
              sx={{
                color: "#667085",
                textTransform: "none",
              }}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#3267E9",
                textTransform: "none",
                px: 3,
                boxShadow: "none",
              }}
            >
              {editingId !== null ? "Save Changes" : "Add Opportunity"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
