
import { useMemo, useState } from "react";
import type { ReactNode, FormEvent } from "react";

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
  Stack,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";

import {
  AddRounded,
  SearchRounded,
  BusinessRounded,
  TrendingUpRounded,
  EditRounded,
  DeleteOutlineRounded,
  LanguageRounded,
  PeopleAltRounded,
  CloseRounded,
} from "@mui/icons-material";

type CompanyStatus = "Active" | "Prospect" | "Inactive";

interface Company {
  id: number;
  name: string;
  industry: string;
  website: string;
  location: string;
  contacts: number;
  status: CompanyStatus;
}

const initialCompanies: Company[] = [
  {
    id: 1,
    name: "Northstar Systems",
    industry: "Information Technology",
    website: "www.northstarsystems.com",
    location: "Bengaluru",
    contacts: 4,
    status: "Active",
  },
  {
    id: 2,
    name: "Bluepeak Logistics",
    industry: "Logistics",
    website: "www.bluepeak.com",
    location: "Mumbai",
    contacts: 3,
    status: "Prospect",
  },
  {
    id: 3,
    name: "Vertex Learning",
    industry: "Education",
    website: "www.vertexlearning.com",
    location: "Hyderabad",
    contacts: 5,
    status: "Active",
  },
  {
    id: 4,
    name: "GlobalEdge Solutions",
    industry: "Consulting",
    website: "www.globaledge.com",
    location: "Chennai",
    contacts: 2,
    status: "Prospect",
  },
  {
    id: 5,
    name: "Summit Technologies",
    industry: "Information Technology",
    website: "www.summittech.com",
    location: "Pune",
    contacts: 6,
    status: "Active",
  },
  {
    id: 6,
    name: "Brightwave Enterprises",
    industry: "Manufacturing",
    website: "www.brightwave.com",
    location: "Delhi",
    contacts: 1,
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  industry: "",
  website: "",
  location: "",
  contacts: "0",
  status: "Prospect" as CompanyStatus,
};

function StatCard({
  title,
  value,
  icon,
  color,
  background,
}: {
  title: string;
  value: number;
  icon: ReactNode;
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
      <CardContent sx={{ p: 2.3, "&:last-child": { pb: 2.3 } }}>
        <Stack direction="row" sx={{
          justifyContent: "space-between"
        }}>
          <Box>
            <Typography sx={{ fontSize: 12, color: "#667085" }}>
              {title}
            </Typography>

            <Typography
              sx={{
                fontSize: 27,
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
              width: 42,
              height: 42,
              color,
              backgroundColor: background,
              borderRadius: "11px",
            }}
          >
            {icon}
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
  );
}

function getStatusColor(status: CompanyStatus) {
  switch (status) {
    case "Active":
      return "success";
    case "Prospect":
      return "info";
    case "Inactive":
      return "default";
  }
}

export default function Companies() {
  const [companies, setCompanies] = useState<Company[]>(
    initialCompanies
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const activeCount = companies.filter(
    (company) => company.status === "Active"
  ).length;

  const prospectCount = companies.filter(
    (company) => company.status === "Prospect"
  ).length;

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesSearch = [
        company.name,
        company.industry,
        company.location,
        company.website,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        company.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [companies, search, statusFilter]);

  const openAddDialog = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEditDialog = (company: Company) => {
    setEditingId(company.id);

    setForm({
      name: company.name,
      industry: company.industry,
      website: company.website,
      location: company.location,
      contacts: String(company.contacts),
      status: company.status,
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

    const companyData: Company = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      industry: form.industry.trim(),
      website: form.website.trim(),
      location: form.location.trim(),
      contacts: Math.max(0, Number(form.contacts) || 0),
      status: form.status,
    };

    if (editingId !== null) {
      setCompanies((previous) =>
        previous.map((company) =>
          company.id === editingId ? companyData : company
        )
      );
    } else {
      setCompanies((previous) => [companyData, ...previous]);
    }

    closeDialog();
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (confirmed) {
      setCompanies((previous) =>
        previous.filter((company) => company.id !== id)
      );
    }
  };

  return (
    <Box sx={{ maxWidth: 1600, mx: "auto" }}>
      {/* Page Heading */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 3
        }}>
        <Box>
          <Typography
            sx={{
              fontSize: 24,
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            Company Management
          </Typography>

          <Typography
            sx={{ fontSize: 12, color: "#98A2B3", mt: 0.5 }}
          >
            Manage and organize your corporate business clients.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddRounded />}
          onClick={openAddDialog}
          sx={{
            textTransform: "none",
            borderRadius: "9px",
            backgroundColor: "#3267E9",
            px: 2.5,
            py: 1.1,
            fontWeight: 600,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#2455CD",
              boxShadow: "none",
            },
          }}
        >
          Add Company
        </Button>
      </Stack>

      {/* Summary Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Total Companies"
          value={companies.length}
          icon={<BusinessRounded />}
          color="#3267E9"
          background="#EAF0FF"
        />

        <StatCard
          title="Active Clients"
          value={activeCount}
          icon={<PeopleAltRounded />}
          color="#12A879"
          background="#E5F8F1"
        />

        <StatCard
          title="Potential Clients"
          value={prospectCount}
          icon={<TrendingUpRounded />}
          color="#A16AE8"
          background="#F3EBFF"
        />
      </Box>

      {/* Company Table */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid #EAECF0",
          borderRadius: "14px",
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "stretch", md: "center" },
              mb: 2.5
            }}>
            <Box>
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 750,
                  color: "#17243D",
                }}
              >
                All Companies
              </Typography>

              <Typography
                sx={{ fontSize: 11, color: "#98A2B3", mt: 0.4 }}
              >
                {filteredCompanies.length} companies displayed
              </Typography>
            </Box>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
            >
              <TextField
                size="small"
                placeholder="Search companies..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                sx={{
                  minWidth: { sm: 240 },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                    backgroundColor: "#FFFFFF",
                  },
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRounded
                          sx={{ fontSize: 19, color: "#98A2B3" }}
                        />
                      </InputAdornment>
                    ),
                  }
                }}
              />

              <TextField
                select
                size="small"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                sx={{
                  minWidth: 130,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Prospect">Prospect</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
            </Stack>
          </Stack>

          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 750 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F8F9FC" }}>
                  {[
                    "COMPANY",
                    "INDUSTRY",
                    "LOCATION",
                    "CONTACTS",
                    "STATUS",
                    "WEBSITE",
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
                        borderBottom: "1px solid #EAECF0",
                      }}
                    >
                      {heading}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredCompanies.map((company) => (
                  <TableRow key={company.id} hover>
                    <TableCell sx={{ py: 1.8 }}>
                      <Stack
                        direction="row"
                        spacing={1.2}
                        sx={{
                          alignItems: "center"
                        }}
                      >
                        <Avatar
                          variant="rounded"
                          sx={{
                            width: 34,
                            height: 34,
                            borderRadius: "9px",
                            backgroundColor: "#EAF0FF",
                            color: "#3267E9",
                          }}
                        >
                          <BusinessRounded fontSize="small" />
                        </Avatar>

                        <Typography
                          sx={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#344054",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {company.name}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell sx={{ fontSize: 11, color: "#667085" }}>
                      {company.industry}
                    </TableCell>

                    <TableCell sx={{ fontSize: 11, color: "#667085" }}>
                      {company.location}
                    </TableCell>

                    <TableCell>
                      <Stack
                        direction="row"
                        spacing={0.7}
                        sx={{
                          alignItems: "center"
                        }}
                      >
                        <PeopleAltRounded
                          sx={{ fontSize: 15, color: "#98A2B3" }}
                        />

                        <Typography
                          sx={{ fontSize: 11, color: "#667085" }}
                        >
                          {company.contacts}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={company.status}
                        color={getStatusColor(company.status)}
                        size="small"
                        sx={{
                          height: 23,
                          fontSize: 10,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Stack
                        direction="row"
                        spacing={0.6}
                        sx={{
                          alignItems: "center"
                        }}
                      >
                        <LanguageRounded
                          sx={{ fontSize: 15, color: "#98A2B3" }}
                        />

                        <Typography
                          sx={{
                            fontSize: 10,
                            color: "#3267E9",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {company.website}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.3}>
                        <Tooltip title="Edit company">
                          <IconButton
                            size="small"
                            onClick={() => openEditDialog(company)}
                          >
                            <EditRounded
                              sx={{ fontSize: 17, color: "#3267E9" }}
                            />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete company">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(company.id)}
                          >
                            <DeleteOutlineRounded
                              sx={{ fontSize: 17, color: "#E05252" }}
                            />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredCompanies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                      <BusinessRounded
                        sx={{
                          fontSize: 35,
                          color: "#C2CAD6",
                          mb: 1,
                        }}
                      />

                      <Typography
                        sx={{ fontSize: 13, color: "#667085" }}
                      >
                        No companies found.
                      </Typography>

                      <Typography
                        sx={{ fontSize: 11, color: "#98A2B3", mt: 0.5 }}
                      >
                        Try another search or add a new company.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add / Edit Company Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
      >
        <Box component="form" onSubmit={handleSubmit}>
          <DialogTitle
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 19,
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            {editingId !== null ? "Edit Company" : "Register New Company"}

            <IconButton onClick={closeDialog} size="small">
              <CloseRounded />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            <Stack spacing={2.2} sx={{ pt: 1 }}>
              <TextField
                fullWidth
                label="Company Name"
                placeholder="Enter company name"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                required
              />

              <TextField
                fullWidth
                label="Industry"
                placeholder="Example: Information Technology"
                value={form.industry}
                onChange={(event) =>
                  setForm({ ...form, industry: event.target.value })
                }
                required
              />

              <TextField
                fullWidth
                label="Company Website"
                placeholder="www.example.com"
                value={form.website}
                onChange={(event) =>
                  setForm({ ...form, website: event.target.value })
                }
              />

              <TextField
                fullWidth
                label="Location"
                placeholder="Enter city"
                value={form.location}
                onChange={(event) =>
                  setForm({ ...form, location: event.target.value })
                }
                required
              />

              <TextField
                fullWidth
                type="number"
                label="Number of Contacts"
                value={form.contacts}
                onChange={(event) =>
                  setForm({ ...form, contacts: event.target.value })
                }
                slotProps={{
                  htmlInput: { min: 0 }
                }}
              />

              <TextField
                fullWidth
                select
                label="Company Status"
                value={form.status}
                onChange={(event) =>
                  setForm({
                    ...form,
                    status: event.target.value as CompanyStatus,
                  })
                }
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Prospect">Prospect</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button
              onClick={closeDialog}
              sx={{ textTransform: "none", color: "#667085" }}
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
              {editingId !== null ? "Save Changes" : "Add Company"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
