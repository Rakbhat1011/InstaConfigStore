import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";

const Header = ({ title }) => {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#1976d2" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          InstaConfigStore {title && `| ${title}`}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
