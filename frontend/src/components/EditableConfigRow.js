import React, { useState } from "react";
import axios from "axios";
//import { Snackbar, Alert } from "@mui/material";


import {
  TableRow, TableCell, TextField, IconButton, Stack, Typography
} from "@mui/material";

import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const EditableConfigRow = ({
  configKey,
  initialValue,
  mainConfig,
  country,
  onUpdate,
  renderAsTableRow = false
}) => {
  const [editMode, setEditMode] = useState(false);
  const [values, setValues] = useState(Array.isArray(initialValue) ? initialValue : [initialValue]);

  const handleChange = (index, newVal) => {
    const updated = [...values];
    updated[index] = newVal;
    setValues(updated);
  };

  const handleAdd = () => {
    setValues([...values, ""]);
  };

  const handleRemove = (index) => {
    setValues(values.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}`, {
        key: configKey,
        value: values,
        main_config: mainConfig,
        country: country
      });
      setEditMode(false);
      onUpdate?.();
    } catch (err) {
      console.error("❌ Failed to save:", err.message);
    }
  };

  if (!renderAsTableRow) return null; // prevent fallback list rendering

  return (
    <TableRow>
      <TableCell>{country}</TableCell>
      <TableCell>{configKey}</TableCell>

      <TableCell>
        {editMode ? (
          <Stack spacing={1}>
            {values.map((val, idx) => (
              <Stack direction="row" spacing={1} alignItems="center" key={idx}>
                <TextField
                  variant="outlined"
                  size="small"
                  value={val}
                  onChange={(e) => handleChange(idx, e.target.value)}
                />
                <IconButton onClick={() => handleRemove(idx)} size="small" color="error">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Stack>
            ))}
            <IconButton onClick={handleAdd} color="primary" size="small">
              <AddIcon fontSize="small" />
            </IconButton>
          </Stack>
        ) : (
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
            {values.join(", ")}
          </Typography>
        )}
      </TableCell>

      <TableCell align="right">
        {editMode ? (
          <>
            <IconButton onClick={handleSave} color="success">
              <SaveIcon />
            </IconButton>
            <IconButton onClick={() => setEditMode(false)} color="inherit">
              <CancelIcon />
            </IconButton>
          </>
        ) : (
          <IconButton onClick={() => setEditMode(true)} color="primary">
            <EditIcon />
          </IconButton>
        )}
      </TableCell>
    </TableRow>
  );
};

export default EditableConfigRow;
