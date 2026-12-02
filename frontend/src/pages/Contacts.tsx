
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
  PeopleAltRounded,
  BusinessRounded,
  EditRounded,
  DeleteOutlineRounded,
  CloseRounded,
  EmailRounded,
  PhoneRounded,
} from "@mui/icons-material";

type ContactStatus = "Active" | "Inactive";

interface Contact {
  id: number;
  name: string;
  designation: string;
  company: string;
  email: string;
  phone: string;
  status: ContactStatus;
}

const companyOptions = [
  "Northstar Systems",
  "Bluepeak Logistics",
  "Vertex Learning",
  "GlobalEdge Solutions",
  "Summit Technologies",
  "Brightwave Enterprises",
];

const initialContacts: Contact[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    designation: "HR Manager",
    company: "Northstar Systems",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Mehta",
    designation: "Operations Manager",
    company: "Bluepeak Logistics",
    email: "priya@example.com",
    phone: "+91 9876543211",
    status: "Active",
  },
  {
    id: 3,
    name: "Arjun Rao",
    designation: "Technical Director",
    company: "Vertex Learning",
    email: "arjun@example.com",
    phone: "+91 9876543212",
    status: "Active",
  },
  {
    id: 4,
    name: "Neha Kapoor",
    designation: "Business Head",
    company: "GlobalEdge Solutions",
    email: "neha@example.com",
    phone: "+91 9876543213",
    status: "Active",
  },
  {
    id: 5,
    name: "Karan Patel",
    designation: "Procurement Manager",
    company: "Summit Technologies",
    email: "karan@example.com",
    phone: "+91 9876543214",
    status: "Inactive",
  },
  {
    id: 6,
    name: "Ananya Reddy",
    designation: "Company Director",
    company: "Northstar Systems",
    email: "ananya@example.com",
    phone: "+91 9876543215",
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  designation: "",
  company: "",
  email: "",
  phone: "",
  status: "Active" as ContactStatus,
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

export default function Contacts() {
  const [contacts, setContacts] = useState<Contact[]>(
    initialContacts
  );

  const [search, setSearch] = useState("");
  const [companyFilter, setCompanyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const activeCount = contacts.filter(
    (contact) => contact.status === "Active"
  ).length;

  const inactiveCount = contacts.filter(
    (contact) => contact.status === "Inactive"
  ).length;

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const searchText = [
        contact.name,
        contact.designation,
        contact.company,
        contact.email,
        contact.phone,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );

      const matchesCompany =
        companyFilter === "All" ||
        contact.company === companyFilter;

      const matchesStatus =
        statusFilter === "All" ||
        contact.status === statusFilter;

      return matchesSearch && matchesCompany && matchesStatus;
    });
  }, [contacts, search, companyFilter, statusFilter]);

  const openAddDialog = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEditDialog = (contact: Contact) => {
    setEditingId(contact.id);

    setForm({
      name: contact.name,
      designation: contact.designation,
      company: contact.company,
      email: contact.email,
      phone: contact.phone,
      status: contact.status,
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

    const contactData: Contact = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      designation: form.designation.trim(),
      company: form.company,
      email: form.email.trim(),
      phone: form.phone.trim(),
      status: form.status,
    };

    if (editingId !== null) {
      setContacts((previous) =>
        previous.map((contact) =>
          contact.id === editingId ? contactData : contact
        )
      );
    } else {
      setContacts((previous) => [contactData, ...previous]);
    }

    closeDialog();
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (confirmed) {
      setContacts((previous) =>
        previous.filter((contact) => contact.id !== id)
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
            Contact Management
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#98A2B3", mt: 0.5 }}>
            Manage corporate client contacts and their information.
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
          Add Contact
        </Button>
      </Box>

      {/* Statistics */}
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
          title="Total Contacts"
          value={contacts.length}
          icon={<PeopleAltRounded />}
          color="#3267E9"
          background="#EAF0FF"
        />

        <StatCard
          title="Active Contacts"
          value={activeCount}
          icon={<BusinessRounded />}
          color="#12A879"
          background="#E5F8F1"
        />

        <StatCard
          title="Inactive Contacts"
          value={inactiveCount}
          icon={<PeopleAltRounded />}
          color="#A16AE8"
          background="#F3EBFF"
        />
      </Box>

      {/* Contacts Table */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid #EAECF0",
          borderRadius: "14px",
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "stretch", md: "center" },
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
              mb: 2.5,
            }}
          >
            <Box>
              <Typography
                sx={{ fontSize: 16, fontWeight: 750, color: "#17243D" }}
              >
                All Contacts
              </Typography>

              <Typography sx={{ fontSize: 11, color: "#98A2B3", mt: 0.4 }}>
                {filteredContacts.length} contacts displayed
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
                placeholder="Search contacts..."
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
                value={companyFilter}
                onChange={(event) => setCompanyFilter(event.target.value)}
                sx={{
                  minWidth: 175,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
              >
                <MenuItem value="All">All Companies</MenuItem>
                {companyOptions.map((company) => (
                  <MenuItem key={company} value={company}>
                    {company}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                size="small"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                sx={{
                  minWidth: 125,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                    fontSize: 12,
                  },
                }}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
            </Box>
          </Box>

          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 850 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F8F9FC" }}>
                  {[
                    "CONTACT",
                    "DESIGNATION",
                    "COMPANY",
                    "EMAIL",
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
                {filteredContacts.map((contact) => (
                  <TableRow key={contact.id} hover>
                    <TableCell sx={{ py: 1.7 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.2,
                        }}
                      >
                        <Avatar
                          sx={{
                            width: 35,
                            height: 35,
                            backgroundColor: "#EAF0FF",
                            color: "#3267E9",
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {contact.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase()}
                        </Avatar>

                        <Typography
                          sx={{
                            fontSize: 11,
                            color: "#344054",
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {contact.name}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell sx={{ fontSize: 11, color: "#667085" }}>
                      {contact.designation}
                    </TableCell>

                    <TableCell sx={{ fontSize: 11, color: "#667085" }}>
                      {contact.company}
                    </TableCell>

                    <TableCell>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.7,
                        }}
                      >
                        <EmailRounded
                          sx={{ fontSize: 15, color: "#98A2B3" }}
                        />
                        <Typography
                          sx={{ fontSize: 10, color: "#667085" }}
                        >
                          {contact.email}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.7,
                        }}
                      >
                        <PhoneRounded
                          sx={{ fontSize: 15, color: "#98A2B3" }}
                        />
                        <Typography
                          sx={{ fontSize: 10, color: "#667085" }}
                        >
                          {contact.phone}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={contact.status}
                        color={
                          contact.status === "Active" ? "success" : "default"
                        }
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: 10,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: "flex", gap: 0.4 }}>
                        <Tooltip title="Edit contact">
                          <IconButton
                            size="small"
                            onClick={() => openEditDialog(contact)}
                          >
                            <EditRounded
                              sx={{ fontSize: 17, color: "#3267E9" }}
                            />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete contact">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(contact.id)}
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

                {filteredContacts.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                      <PeopleAltRounded
                        sx={{ fontSize: 35, color: "#C2CAD6", mb: 1 }}
                      />

                      <Typography sx={{ fontSize: 13, color: "#667085" }}>
                        No contacts found.
                      </Typography>

                      <Typography sx={{ fontSize: 11, color: "#98A2B3" }}>
                        Try another search or add a new contact.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add / Edit Contact Dialog */}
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
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 19,
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            {editingId !== null ? "Edit Contact" : "Add New Contact"}

            <IconButton onClick={closeDialog} size="small">
              <CloseRounded />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
                pt: 1,
              }}
            >
              <TextField
                fullWidth
                required
                label="Contact Name"
                placeholder="Enter full name"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />

              <TextField
                fullWidth
                required
                label="Designation"
                placeholder="Example: HR Manager"
                value={form.designation}
                onChange={(event) =>
                  setForm({ ...form, designation: event.target.value })
                }
              />

              <TextField
                select
                fullWidth
                required
                label="Associated Company"
                value={form.company}
                onChange={(event) =>
                  setForm({ ...form, company: event.target.value })
                }
                sx={{ gridColumn: "1 / -1" }}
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
                label="Contact Status"
                value={form.status}
                onChange={(event) =>
                  setForm({
                    ...form,
                    status: event.target.value as ContactStatus,
                  })
                }
                sx={{ gridColumn: "1 / -1" }}
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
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
              {editingId !== null ? "Save Changes" : "Add Contact"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
