
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box, Typography, Grid, Card, CardContent,
  AppBar, Toolbar, IconButton, TextField,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Snackbar, Alert, Tooltip, Fab
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router-dom";

const MainConfigList = () => {
  const [configs, setConfigs] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [newConfig, setNewConfig] = useState("");
  const [editingConfig, setEditingConfig] = useState(null);
  const [newConfigName, setNewConfigName] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => {
    const fetchMainConfigs = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/main-configs`);
        setConfigs(res.data.sort());
      } catch (err) {
        console.error("Failed to load main configs:", err.message);
      }
    };
    fetchMainConfigs();
  }, []);

  const handleSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  return (
    <>
      {/* AppBar */}
      <AppBar position="static" color="primary" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component={Link} to="/" color="inherit" sx={{ textDecoration: 'none' }}>
            InstaConfigStore
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Content */}
      <Box sx={{ backgroundColor: "#f9f9f9", minHeight: "100vh", py: 4 }}>
        <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>
          Available Main Configurations
        </Typography>

        <Grid container spacing={3} justifyContent="center" mt={1} px={2}>
          {configs.map((config) => (
            <Grid item xs={12} sm={6} md={4} key={config}>
              <Card sx={{ minWidth: 250, p: 2, borderRadius: 2, boxShadow: 2 }}>
                <CardContent>
                  <Box display="flex" alignItems="center" justifyContent="space-between">
                    {editingConfig === config ? (
                      <TextField
                        size="small"
                        value={newConfigName}
                        onChange={(e) => setNewConfigName(e.target.value)}
                        onKeyDown={async (e) => {
                          if (e.key === "Enter") {
                            try {
                              await axios.put(`${process.env.REACT_APP_API_URL}/main-configs/${config}`, {
                                newName: newConfigName
                              });
                              setConfigs((prev) =>
                                prev.map((c) => (c === config ? newConfigName : c)).sort()
                              );
                              setEditingConfig(null);
                              handleSnackbar("Main Config renamed successfully");
                            } catch (err) {
                              handleSnackbar("Rename failed", "error");
                            }
                          }
                        }}
                      />
                    ) : (
                      <Typography
                        variant="h6"
                        fontWeight="500"
                        sx={{ cursor: "pointer" }}
                        onClick={() => (window.location.href = `/main-configs/${config}`)}
                      >
                        {config}
                      </Typography>
                    )}

                    <Box>
                      <Tooltip title="Rename">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingConfig(config);
                            setNewConfigName(config);
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={async (e) => {
                            e.stopPropagation();
                            const confirm = window.confirm(`Delete "${config}"?`);
                            if (confirm) {
                              try {
                                await axios.delete(`${process.env.REACT_APP_API_URL}/main-configs/${config}`);
                                setConfigs((prev) => prev.filter((c) => c !== config));
                                handleSnackbar("Deleted successfully");
                              } catch (err) {
                                handleSnackbar("Delete failed", "error");
                              }
                            }
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* FAB for Adding New Main Config */}
      <Fab
        color="primary"
        aria-label="add"
        onClick={() => setOpenDialog(true)}
        sx={{ position: 'fixed', bottom: 32, right: 32 }}
      >
        <AddIcon />
      </Fab>

      {/* Dialog to Add Config */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Add New Main Config</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Main Config Name"
            fullWidth
            variant="outlined"
            value={newConfig}
            onChange={(e) => setNewConfig(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            onClick={async () => {
              try {
                await axios.post(`${process.env.REACT_APP_API_URL}`, {
                  key: "default_key",
                  value: ["default_value"],
                  main_config: newConfig,
                  country: "US"
                });
                setConfigs((prev) => [...prev, newConfig].sort());
                setOpenDialog(false);
                setNewConfig("");
                handleSnackbar("Main Config added successfully");
              } catch (err) {
                handleSnackbar("Failed to add Main Config", "error");
              }
            }}
            variant="contained"
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default MainConfigList;
