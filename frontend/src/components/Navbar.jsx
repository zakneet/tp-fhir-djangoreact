import React, { useContext } from 'react';
import { AppBar, Toolbar, IconButton, Typography, Box, Avatar, Menu, MenuItem } from '@mui/material';
import { DarkMode, LightMode, AccountCircle } from '@mui/icons-material';
import { ThemeModeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext';
import { useTheme } from '@mui/material/styles';

const DRAWER_WIDTH = 260;

const Navbar = () => {
    const theme = useTheme();
    const colorMode = useContext(ThemeModeContext);
    const { logout } = useContext(AuthContext);
    
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleMenu = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleLogout = () => {
        handleClose();
        logout();
    };

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                width: `calc(100% - ${DRAWER_WIDTH}px)`,
                ml: `${DRAWER_WIDTH}px`,
                bgcolor: 'background.paper',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
                color: 'text.primary'
            }}
        >
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
                    Cockpit Clinique
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={colorMode.toggleColorMode} color="inherit">
                        {theme.palette.mode === 'dark' ? <LightMode /> : <DarkMode />}
                    </IconButton>
                    <IconButton onClick={handleMenu} color="inherit">
                        <AccountCircle />
                    </IconButton>
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
                        <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
