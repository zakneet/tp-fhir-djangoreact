import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';

const MedicalStatCard = ({ title, value, icon, color, trend }) => {
    return (
        <Card 
            component={motion.div}
            whileHover={{ y: -5 }}
            sx={{ borderRadius: 3, height: '100%' }}
        >
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ 
                        p: 1.5, 
                        borderRadius: 2, 
                        bgcolor: `${color}.light`, 
                        color: `${color}.dark`,
                        display: 'flex',
                        opacity: 0.8
                    }}>
                        {icon}
                    </Box>
                    {trend && (
                        <Typography variant="body2" color="success.main" fontWeight="bold">
                            {trend}
                        </Typography>
                    )}
                </Box>
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>
                    {value}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight="500">
                    {title}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default MedicalStatCard;
