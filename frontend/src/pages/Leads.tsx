
import { useMemo, useState } from "react";
import type { FormEvent } from "react";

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
  MenuItem,
  TextField,
  Tooltip,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import {
  AddRounded,
  SearchRounded,
  PersonSearchRounded,
  FiberNewRounded,
  VerifiedRounded,
  CheckCircleRounded,
  EditRounded,
  DeleteOutlineRounded,
  CloseRounded,
  CheckCircleOutlineRounded,
} from "@mui/icons-material";

type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Converted"
  | "Lost";

interface Lead {
  id: number;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  source: string;
  assignedTo: string;
  status: LeadStatus;
  enquiry: string;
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

const sourceOptions = [
  "Website",
  "Referral",
  "LinkedIn",
  "Email",
  "Phone",
  "Campaign",
  "Other",
];

const initialLeads: Lead[] = [
  {
    id: 1,
    company: "Northstar Systems",
    contactName: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    source: "Website",
    assignedTo: "Anita Rao",
    status: "Qualified",
    enquiry: "Enquiry about enterprise software development.",
  },
  {
    id: 2,
    company: "Bluepeak Logistics",
    contactName: "Priya Mehta",
    email: "priya@example.com",
    phone: "+91 9876543211",
    source: "Referral",
    assignedTo: "Rahul Kumar",
    status: "New",
    enquiry: "Interested in a business technology solution.",
  },
  {
    id: 3,
    company: "Vertex Learning",
    contactName: "Arjun Rao",
    email: "arjun@example.com",
    phone: "+91 9876543212",
    source: "LinkedIn",
    assignedTo: "Megha Shah",
    status: "Contacted",
    enquiry: "Discussing potential corporate technology services.",
  },
  {
    id: 4,
    company: "GlobalEdge Solutions",
    contactName: "Neha Kapoor",
    email: "neha@example.com",
    phone: "+91 9876543213",
    source: "Campaign",
    assignedTo: "Anita Rao",
    status: "Qualified",
    enquiry: "Requested a consultation and service proposal.",
  },
  {
    id: 5,
    company: "Summit Technologies",
    contactName: "Karan Patel",
    email: "karan@example.com",
    phone: "+91 9876543214",
    source: "Email",
    assignedTo: "Arjun Reddy",
    status: "Converted",
    enquiry: "Business enquiry successfully converted.",
  },
  {
    id: 6,
    company: "Brightwave Enterprises",
    contactName: "Ananya Reddy",
    email: "ananya@example.com",
    phone: "+91 9876543215",
    source: "Phone",
    assignedTo: "Rahul Kumar",
    status: "Lost",
    enquiry: "Client decided not to proceed at this time.",
  },
];

const emptyForm = {
  company: "",
  contactName: "",
  email: "",
  phone: "",
  source: "Website",
  assignedTo: "",
  status: "New" as LeadStatus,
  enquiry: "",
};

function getStatusColor(
  status: LeadStatus
): "success" | "info" | "warning" | "error" | "default" {
  switch (status) {
    case "New":
      return "info";
    case "Contacted":
      return "warning";
    case "Qualified":
      return "success";
    case "Converted":
      return "success";
    case "Lost":
      return "error";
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
  value: number;
  icon: React.ReactNode;
  color: string;
  background: string;
}) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #EAECF0",
        borderRadius: "13px",
        height: "100%",
      }}
    >
      <CardContent
        sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}
      >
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
                fontSize: 28,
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

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const newCount = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const qualifiedCount = leads.filter(
    (lead) => lead.status === "Qualified"
  ).length;

  const convertedCount = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const searchText = [
        lead.company,
        lead.contactName,
        lead.email,
        lead.phone,
        lead.assignedTo,
        lead.source,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );

      const matchesStatus =
        statusFilter === "All" ||
        lead.status === statusFilter;

      const matchesSource =
        sourceFilter === "All" ||
        lead.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [leads, search, statusFilter, sourceFilter]);

  const openAddDialog = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEditDialog = (lead: Lead) => {
    setEditingId(lead.id);

    setForm({
      company: lead.company,
      contactName: lead.contactName,
      email: lead.email,
      phone: lead.phone,
      source: lead.source,
      assignedTo: lead.assignedTo,
      status: lead.status,
      enquiry: lead.enquiry,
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

    const leadData: Lead = {
      id: editingId ?? Date.now(),
      company: form.company,
      contactName: form.contactName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      source: form.source,
      assignedTo: form.assignedTo,
      status: form.status,
      enquiry: form.enquiry.trim(),
    };

    if (editingId !== null) {
      setLeads((previous) =>
        previous.map((lead) =>
          lead.id === editingId ? leadData : lead
        )
      );
    } else {
      setLeads((previous) => [leadData, ...previous]);
    }

    closeDialog();
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this lead?"
    );

    if (confirmed) {
      setLeads((previous) =>
        previous.filter((lead) => lead.id !== id)
      );
    }
  };

  const handleConvert = (id: number) => {
    const confirmed = window.confirm(
      "Mark this qualified lead as converted?"
    );

    if (confirmed) {
      setLeads((previous) =>
        previous.map((lead) =>
          lead.id === id
            ? { ...lead, status: "Converted" }
            : lead
        )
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
            Lead Management
          </Typography>

          <Typography
            sx={{ fontSize: 12, color: "#98A2B3", mt: 0.5 }}
          >
            Capture, assign and track potential business clients.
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
          Add Lead
        </Button>
      </Box>

      {/* Summary Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <SummaryCard
          title="Total Leads"
          value={leads.length}
          icon={<PersonSearchRounded />}
          color="#3267E9"
          background="#EAF0FF"
        />

        <SummaryCard
          title="New Leads"
          value={newCount}
          icon={<FiberNewRounded />}
          color="#1684C7"
          background="#E5F4FC"
        />

        <SummaryCard
          title="Qualified Leads"
          value={qualifiedCount}
          icon={<VerifiedRounded />}
          color="#12A879"
          background="#E5F8F1"
        />

        <SummaryCard
          title="Converted Leads"
          value={convertedCount}
          icon={<CheckCircleRounded />}
          color="#A16AE8"
          background="#F3EBFF"
        />
      </Box>

      {/* Leads Table */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid #EAECF0",
          borderRadius: "14px",
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          {/* Search and Filters */}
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
                All Business Leads
              </Typography>

              <Typography sx={{ fontSize: 11, color: "#98A2B3", mt: 0.4 }}>
                {filteredLeads.length} leads displayed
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
                placeholder="Search leads..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                sx={{
                  minWidth: 210,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <SearchRounded
                        sx={{ color: "#98A2B3", fontSize: 19, mr: 1 }}
                      />
                    ),
                  },
                }}
              />

              <TextField
                select
                size="small"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                sx={{
                  minWidth: 135,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="New">New</MenuItem>
                <MenuItem value="Contacted">Contacted</MenuItem>
                <MenuItem value="Qualified">Qualified</MenuItem>
                <MenuItem value="Converted">Converted</MenuItem>
                <MenuItem value="Lost">Lost</MenuItem>
              </TextField>

              <TextField
                select
                size="small"
                value={sourceFilter}
                onChange={(event) => setSourceFilter(event.target.value)}
                sx={{
                  minWidth: 135,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
              >
                <MenuItem value="All">All Sources</MenuItem>
                {sourceOptions.map((source) => (
                  <MenuItem key={source} value={source}>
                    {source}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          </Box>

          {/* Leads Data Table */}
          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 1050 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F8F9FC" }}>
                  {[
                    "COMPANY / CONTACT",
                    "SOURCE",
                    "ASSIGNED TO",
                    "PHONE",
                    "STATUS",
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
                {filteredLeads.map((lead) => (
                  <TableRow key={lead.id} hover>
                    <TableCell sx={{ py: 1.8 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.2,
                        }}
                      >
                        <Avatar
                          variant="rounded"
                          sx={{
                            width: 35,
                            height: 35,
                            backgroundColor: "#EAF0FF",
                            color: "#3267E9",
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {lead.company.slice(0, 2).toUpperCase()}
                        </Avatar>

                        <Box>
                          <Typography
                            sx={{
                              fontSize: 11,
                              color: "#344054",
                              fontWeight: 700,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {lead.company}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: 10,
                              color: "#98A2B3",
                              mt: 0.3,
                            }}
                          >
                            {lead.contactName}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell sx={{ fontSize: 11, color: "#667085" }}>
                      {lead.source}
                    </TableCell>

                    <TableCell sx={{ fontSize: 11, color: "#667085" }}>
                      {lead.assignedTo}
                    </TableCell>

                    <TableCell sx={{ fontSize: 11, color: "#667085" }}>
                      {lead.phone}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={lead.status}
                        color={getStatusColor(lead.status)}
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
                          gap: 0.3,
                        }}
                      >
                        {lead.status === "Qualified" && (
                          <Tooltip title="Convert lead">
                            <IconButton
                              size="small"
                              onClick={() => handleConvert(lead.id)}
                            >
                              <CheckCircleOutlineRounded
                                sx={{ fontSize: 18, color: "#12A879" }}
                              />
                            </IconButton>
                          </Tooltip>
                        )}

                        <Tooltip title="Edit lead">
                          <IconButton
                            size="small"
                            onClick={() => openEditDialog(lead)}
                          >
                            <EditRounded
                              sx={{ fontSize: 17, color: "#3267E9" }}
                            />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete lead">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(lead.id)}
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

                {filteredLeads.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                      <PersonSearchRounded
                        sx={{ fontSize: 35, color: "#C2CAD6", mb: 1 }}
                      />

                      <Typography sx={{ fontSize: 13, color: "#667085" }}>
                        No leads found.
                      </Typography>

                      <Typography sx={{ fontSize: 11, color: "#98A2B3" }}>
                        Try another search or add a new lead.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add / Edit Lead Dialog */}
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
            {editingId !== null ? "Edit Lead" : "Register New Lead"}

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
                placeholder="Enter contact name"
                value={form.contactName}
                onChange={(event) =>
                  setForm({ ...form, contactName: event.target.value })
                }
              />

              <TextField
                fullWidth
                required
                type="email"
                label="Business Email"
                placeholder="name@company.com"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
              />

              <TextField
                fullWidth
                required
                label="Phone Number"
                placeholder="+91"
                value={form.phone}
                onChange={(event) =>
                  setForm({ ...form, phone: event.target.value })
                }
              />

              <TextField
                select
                fullWidth
                required
                label="Lead Source"
                value={form.source}
                onChange={(event) =>
                  setForm({ ...form, source: event.target.value })
                }
              >
                {sourceOptions.map((source) => (
                  <MenuItem key={source} value={source}>
                    {source}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                required
                label="Assign Employee"
                value={form.assignedTo}
                onChange={(event) =>
                  setForm({ ...form, assignedTo: event.target.value })
                }
              >
                {employeeOptions.map((employee) => (
                  <MenuItem key={employee} value={employee}>
                    {employee}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                label="Lead Status"
                value={form.status}
                onChange={(event) =>
                  setForm({
                    ...form,
                    status: event.target.value as LeadStatus,
                  })
                }
              >
                <MenuItem value="New">New</MenuItem>
                <MenuItem value="Contacted">Contacted</MenuItem>
                <MenuItem value="Qualified">Qualified</MenuItem>
                <MenuItem value="Converted">Converted</MenuItem>
                <MenuItem value="Lost">Lost</MenuItem>
              </TextField>

              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Enquiry Details"
                placeholder="Describe the customer's business requirements..."
                value={form.enquiry}
                onChange={(event) =>
                  setForm({ ...form, enquiry: event.target.value })
                }
                sx={{ gridColumn: "1 / -1" }}
              />
            </Box>
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button
              onClick={closeDialog}
              sx={{ color: "#667085", textTransform: "none" }}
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
              {editingId !== null ? "Save Changes" : "Add Lead"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
