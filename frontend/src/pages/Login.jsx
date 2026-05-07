import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper, Alert, CircularProgress } from '@mui/material';
import { motion } from 'framer-motion';
import { Assessment } from '@mui/icons-material';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data) => {
        setIsLoading(true);
        setError('');
        try {
            await login(data.username, data.password);
            navigate('/dashboard');
        } catch (err) {
            setError('Identifiants invalides ou erreur de connexion.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Box 
            sx={{ 
                minHeight: '100vh', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
                p: 2
            }}
        >
            <Paper
                component={motion.div}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                elevation={24}
                sx={{
                    p: 5,
                    width: '100%',
                    maxWidth: 400,
                    borderRadius: 4,
                    bgcolor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}
            >
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Assessment color="primary" sx={{ fontSize: 40 }} />
                    <Typography variant="h4" fontWeight="bold" color="primary.main">
                        FHIR Health
                    </Typography>
                </Box>
                
                <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
                    Portail Médical Sécurisé
                </Typography>

                {error && <Alert severity="error" sx={{ width: '100%', mb: 3 }}>{error}</Alert>}

                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
                    <TextField
                        fullWidth
                        label="Nom d'utilisateur"
                        variant="outlined"
                        margin="normal"
                        {...register('username', { required: 'Ce champ est requis' })}
                        error={!!errors.username}
                        helperText={errors.username?.message}
                    />
                    <TextField
                        fullWidth
                        label="Mot de passe"
                        type="password"
                        variant="outlined"
                        margin="normal"
                        {...register('password', { required: 'Ce champ est requis' })}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        sx={{ mb: 4 }}
                    />
                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={isLoading}
                        sx={{ py: 1.5, borderRadius: 2 }}
                    >
                        {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Se connecter'}
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};

export default Login;
