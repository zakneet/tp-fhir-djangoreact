import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Typography, Box } from '@mui/material';
import { Dashboard, People, Assessment } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const DRAWER_WIDTH = 260;

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { text: 'Tableau de bord', icon: <Dashboard />, path: '/dashboard' },
        { text: 'Patients', icon: <People />, path: '/patients' },
        { text: 'Observations', icon: <Assessment />, path: '/observations' },
    ];

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: DRAWER_WIDTH,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: DRAWER_WIDTH,
                    boxSizing: 'border-box',
                    borderRight: '1px solid rgba(0,0,0,0.08)',
                    bgcolor: 'background.paper',
                },
            }}
        >
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Assessment color="primary" sx={{ fontSize: 32 }} />
                <Typography variant="h6" color="primary" fontWeight="bold">
                    FHIR Health
                </Typography>
            </Box>
            <List sx={{ px: 2 }}>
                {menuItems.map((item) => {
                    const active = location.pathname.startsWith(item.path);
                    return (
                        <ListItem
                            button
                            key={item.text}
                            onClick={() => navigate(item.path)}
                            component={motion.div}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            sx={{
                                mb: 1,
                                borderRadius: 2,
                                bgcolor: active ? 'primary.main' : 'transparent',
                                color: active ? 'primary.contrastText' : 'text.primary',
                                '&:hover': {
                                    bgcolor: active ? 'primary.main' : 'action.hover',
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: active ? 'inherit' : 'action.active', minWidth: 40 }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: active ? 600 : 500 }} />
                        </ListItem>
                    );
                })}
            </List>
        </Drawer>
    );
};

export default Sidebar;
