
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
  InputAdornment,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  SearchRounded,
  PhoneRounded,
  EventRounded,
  EmailRounded,
  TaskAltRounded,
  EditRounded,
  DeleteOutlineRounded,
  CloseRounded,
  CheckCircleRounded,
  ScheduleRounded,
} from "@mui/icons-material";

type ActivityType = "Call" | "Meeting" | "Email" | "Task";
type ActivityStatus = "Pending" | "In Progress" | "Completed";
type ActivityPriority = "High" | "Medium" | "Low";

interface Activity {
  id: number;
  subject: string;
  type: ActivityType;
  company: string;
  contact: string;
  assignedTo: string;
  dueDate: string;
  dueTime: string;
  priority: ActivityPriority;
  status: ActivityStatus;
  description: string;
}

const employees = [
  "Anita Rao",
  "Rahul Kumar",
  "Megha Shah",
  "Arjun Reddy",
];

const companies = [
  "Northstar Systems",
  "Bluepeak Logistics",
  "Vertex Learning",
  "GlobalEdge Solutions",
  "Summit Technologies",
  "Brightwave Enterprises",
];

const activityTypes: ActivityType[] = [
  "Call",
  "Meeting",
  "Email",
  "Task",
];

const initialActivities: Activity[] = [
  {
    id: 1,
    subject: "Follow-up call regarding software proposal",
    type: "Call",
    company: "Northstar Systems",
    contact: "Rahul Sharma",
    assignedTo: "Anita Rao",
    dueDate: "2026-12-02",
    dueTime: "10:00",
    priority: "High",
    status: "Pending",
    description: "Discuss proposal feedback and pricing.",
  },
  {
    id: 2,
    subject: "Product demonstration",
    type: "Meeting",
    company: "Bluepeak Logistics",
    contact: "Priya Mehta",
    assignedTo: "Rahul Kumar",
    dueDate: "2026-12-03",
    dueTime: "11:30",
    priority: "High",
    status: "In Progress",
    description: "Demonstrate the CRM product features.",
  },
  {
    id: 3,
    subject: "Send company introduction",
    type: "Email",
    company: "Vertex Learning",
    contact: "Arjun Rao",
    assignedTo: "Megha Shah",
    dueDate: "2026-12-04",
    dueTime: "14:00",
    priority: "Medium",
    status: "Completed",
    description: "Send introduction and service details.",
  },
  {
    id: 4,
    subject: "Prepare project requirements",
    type: "Task",
    company: "GlobalEdge Solutions",
    contact: "Neha Kapoor",
    assignedTo: "Arjun Reddy",
    dueDate: "2026-12-05",
    dueTime: "09:30",
    priority: "Medium",
    status: "Pending",
    description: "Prepare the initial requirement document.",
  },
  {
    id: 5,
    subject: "Discuss contract terms",
    type: "Call",
    company: "Summit Technologies",
    contact: "Karan Patel",
    assignedTo: "Anita Rao",
    dueDate: "2026-12-06",
    dueTime: "15:00",
    priority: "Low",
    status: "Pending",
    description: "Discuss the final agreement.",
  },
];

const emptyForm = {
  subject: "",
  type: "Task" as ActivityType,
  company: "",
  contact: "",
  assignedTo: "",
  dueDate: "",
  dueTime: "",
  priority: "Medium" as ActivityPriority,
  status: "Pending" as ActivityStatus,
  description: "",
};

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
                fontSize: 25,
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
              width: 44,
              height: 44,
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

function getStatusColor(status: ActivityStatus) {
  switch (status) {
    case "Pending":
      return "warning" as const;
    case "In Progress":
      return "info" as const;
    case "Completed":
      return "success" as const;
  }
}

function getPriorityColor(priority: ActivityPriority) {
  switch (priority) {
    case "High":
      return "error" as const;
    case "Medium":
      return "warning" as const;
    case "Low":
      return "success" as const;
  }
}

function getActivityIcon(type: ActivityType) {
  switch (type) {
    case "Call":
      return <PhoneRounded />;
    case "Meeting":
      return <EventRounded />;
    case "Email":
      return <EmailRounded />;
    case "Task":
      return <TaskAltRounded />;
  }
}

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>(
    initialActivities
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const pendingCount = activities.filter(
    (item) => item.status === "Pending"
  ).length;

  const inProgressCount = activities.filter(
    (item) => item.status === "In Progress"
  ).length;

  const completedCount = activities.filter(
    (item) => item.status === "Completed"
  ).length;

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const searchText = [
        item.subject,
        item.company,
        item.contact,
        item.assignedTo,
        item.type,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [activities, search, statusFilter, typeFilter]);

  const openAddDialog = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEditDialog = (item: Activity) => {
    setEditingId(item.id);

    setForm({
      subject: item.subject,
      type: item.type,
      company: item.company,
      contact: item.contact,
      assignedTo: item.assignedTo,
      dueDate: item.dueDate,
      dueTime: item.dueTime,
      priority: item.priority,
      status: item.status,
      description: item.description,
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

    const activityData: Activity = {
      id: editingId ?? Date.now(),
      subject: form.subject.trim(),
      type: form.type,
      company: form.company,
      contact: form.contact.trim(),
      assignedTo: form.assignedTo,
      dueDate: form.dueDate,
      dueTime: form.dueTime,
      priority: form.priority,
      status: form.status,
      description: form.description.trim(),
    };

    if (editingId !== null) {
      setActivities((previous) =>
        previous.map((item) =>
          item.id === editingId ? activityData : item
        )
      );
    } else {
      setActivities((previous) => [
        activityData,
        ...previous,
      ]);
    }

    closeDialog();
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this activity?")) {
      setActivities((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const handleStatusChange = (
    id: number,
    status: ActivityStatus
  ) => {
    setActivities((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  return (
    <Box sx={{ maxWidth: 1600, mx: "auto" }}>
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
            sx={{ fontSize: 24, fontWeight: 800, color: "#17243D" }}
          >
            Activities & Follow-ups
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#98A2B3", mt: 0.5 }}>
            Manage customer calls, meetings, emails and daily tasks.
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
          Add Activity
        </Button>
      </Box>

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
          title="Total Activities"
          value={activities.length}
          icon={<EventRounded />}
          color="#3267E9"
          background="#EAF0FF"
        />
        <SummaryCard
          title="Pending"
          value={pendingCount}
          icon={<ScheduleRounded />}
          color="#D97706"
          background="#FFF5E6"
        />
        <SummaryCard
          title="In Progress"
          value={inProgressCount}
          icon={<TrendingUpRounded />}
          color="#2878CF"
          background="#E8F3FF"
        />
        <SummaryCard
          title="Completed"
          value={completedCount}
          icon={<CheckCircleRounded />}
          color="#16A36A"
          background="#E8F8EF"
        />
      </Box>

      <Card
        elevation={0}
        sx={{
          border: "1px solid #EAECF0",
          borderRadius: "13px",
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              mb: 2.5,
            }}
          >
            <TextField
              size="small"
              placeholder="Search activities..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              sx={{ minWidth: { xs: "100%", sm: 260 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRounded sx={{ color: "#98A2B3" }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              select
              size="small"
              label="Status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="All">All Statuses</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="In Progress">In Progress</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
            </TextField>

            <TextField
              select
              size="small"
              label="Activity Type"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="All">All Types</MenuItem>
              {activityTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 1050 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
                  {[
                    "Activity",
                    "Company / Contact",
                    "Assigned To",
                    "Due Date",
                    "Priority",
                    "Status",
                    "Actions",
                  ].map((heading) => (
                    <TableCell
                      key={heading}
                      sx={{
                        fontWeight: 700,
                        color: "#667085",
                        fontSize: 12,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {heading}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredActivities.map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                        <Avatar
                          variant="rounded"
                          sx={{
                            width: 36,
                            height: 36,
                            backgroundColor: "#EAF0FF",
                            color: "#3267E9",
                          }}
                        >
                          {getActivityIcon(item.type)}
                        </Avatar>
                        <Box>
                          <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                            {item.subject}
                          </Typography>
                          <Typography sx={{ fontSize: 11, color: "#98A2B3" }}>
                            {item.type}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                        {item.company}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#98A2B3" }}>
                        {item.contact}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ fontSize: 12 }}>
                      {item.assignedTo}
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 12 }}>
                        {item.dueDate}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#98A2B3" }}>
                        {item.dueTime}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={item.priority}
                        color={getPriorityColor(item.priority)}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell>
                      <TextField
                        select
                        size="small"
                        value={item.status}
                        onChange={(event) =>
                          handleStatusChange(
                            item.id,
                            event.target.value as ActivityStatus
                          )
                        }
                        sx={{
                          minWidth: 130,
                          "& .MuiInputBase-input": { fontSize: 11 },
                        }}
                      >
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="In Progress">In Progress</MenuItem>
                        <MenuItem value="Completed">Completed</MenuItem>
                      </TextField>
                    </TableCell>

                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => openEditDialog(item)}
                        sx={{ color: "#3267E9" }}
                      >
                        <EditRounded fontSize="small" />
                      </IconButton>

                      <IconButton
                        size="small"
                        onClick={() => handleDelete(item.id)}
                        sx={{ color: "#E5484D" }}
                      >
                        <DeleteOutlineRounded fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredActivities.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                      <Typography sx={{ color: "#98A2B3", fontSize: 13 }}>
                        No activities found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
        >
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            {editingId !== null ? "Edit Activity" : "Add New Activity"}

            <IconButton onClick={closeDialog} size="small">
              <CloseRounded />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            <Box sx={{ display: "grid", gap: 2, pt: 1 }}>
              <TextField
                label="Activity Subject"
                required
                fullWidth
                value={form.subject}
                onChange={(event) =>
                  setForm({ ...form, subject: event.target.value })
                }
              />

              <TextField
                select
                label="Activity Type"
                required
                fullWidth
                value={form.type}
                onChange={(event) =>
                  setForm({
                    ...form,
                    type: event.target.value as ActivityType,
                  })
                }
              >
                {activityTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="Company"
                required
                fullWidth
                value={form.company}
                onChange={(event) =>
                  setForm({ ...form, company: event.target.value })
                }
              >
                {companies.map((company) => (
                  <MenuItem key={company} value={company}>
                    {company}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                label="Contact Person"
                required
                fullWidth
                value={form.contact}
                onChange={(event) =>
                  setForm({ ...form, contact: event.target.value })
                }
              />

              <TextField
                select
                label="Assigned Employee"
                required
                fullWidth
                value={form.assignedTo}
                onChange={(event) =>
                  setForm({ ...form, assignedTo: event.target.value })
                }
              >
                {employees.map((employee) => (
                  <MenuItem key={employee} value={employee}>
                    {employee}
                  </MenuItem>
                ))}
              </TextField>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                }}
              >
                <TextField
                  label="Due Date"
                  type="date"
                  required
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={form.dueDate}
                  onChange={(event) =>
                    setForm({ ...form, dueDate: event.target.value })
                  }
                />

                <TextField
                  label="Due Time"
                  type="time"
                  required
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={form.dueTime}
                  onChange={(event) =>
                    setForm({ ...form, dueTime: event.target.value })
                  }
                />
              </Box>

              <TextField
                select
                label="Priority"
                fullWidth
                value={form.priority}
                onChange={(event) =>
                  setForm({
                    ...form,
                    priority: event.target.value as ActivityPriority,
                  })
                }
              >
                <MenuItem value="High">High</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
              </TextField>

              <TextField
                select
                label="Status"
                fullWidth
                value={form.status}
                onChange={(event) =>
                  setForm({
                    ...form,
                    status: event.target.value as ActivityStatus,
                  })
                }
              >
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </TextField>

              <TextField
                label="Description"
                fullWidth
                multiline
                rows={3}
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
              />
            </Box>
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
                boxShadow: "none",
              }}
            >
              {editingId !== null ? "Save Changes" : "Create Activity"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
