import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import EditableConfigRow from "./EditableConfigRow";
import Header from "./Header";



import {
  Box,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography
} from "@mui/material";

const MainConfigDetails = () => {
  const { mainConfig } = useParams();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const countryRes = await axios.get(`${process.env.REACT_APP_API_URL}/main-configs/${mainConfig}/countries`);
        const countries = countryRes.data;

        const all = [];
        for (const country of countries) {
          const configRes = await axios.get(`${process.env.REACT_APP_API_URL}/main-configs/${mainConfig}/${country}`);
          configRes.data.forEach(config => {
            all.push({ ...config, country });
          });
        }

        setRows(all);
      } catch (err) {
        console.error("❌ Error loading config table:", err.message);
      }
    };

    fetchAll();
  }, [mainConfig]);

  const refreshCountry = async (country) => {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/main-configs/${mainConfig}/${country}`);
    const updated = res.data.map(cfg => ({ ...cfg, country }));

    setRows(prev =>
      [...prev.filter(r => r.country !== country), ...updated].sort((a, b) => a.country.localeCompare(b.country))
    );
  };

  return (
    <>
      <Header title={mainConfig} />
  
      <Box sx={{ maxWidth: "100%", p: 2 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Main Config: <span style={{ color: "#1976d2" }}>{mainConfig}</span>
        </Typography>
  
        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell sx={{ fontWeight: 600 }}>Country</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Config Key</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Values</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
  
            <TableBody>
              {rows.map(({ key, value, country }) => (
                <EditableConfigRow
                  key={`${country}-${key}`}
                  configKey={key}
                  initialValue={value}
                  country={country}
                  mainConfig={mainConfig}
                  onUpdate={() => refreshCountry(country)}
                  renderAsTableRow
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
       </>
  );
};
export default MainConfigDetails;
