import React from 'react';
import { Drawer, List, ListItem, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';

function Sidebar({ open, onClose }) {
  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <List sx={{ width: 250 }}>
        <ListItem button component={Link} to="/">
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button component={Link} to="/courses">
          <ListItemText primary="Courses" />
        </ListItem>
        <ListItem button component={Link} to="/progress">
          <ListItemText primary="Progress" />
        </ListItem>
        <ListItem button component={Link} to="/payment">
          <ListItemText primary="Payment" />
        </ListItem>
        <ListItem button component={Link} to="/certificate/1">
          <ListItemText primary="Certificate" />
        </ListItem>
      </List>
    </Drawer>
  );
}

export default Sidebar;
