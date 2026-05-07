import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, IconButton, TextField, InputAdornment } from '@mui/material';
import { motion } from 'framer-motion';
import { Visibility, Search, Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { getPatients } from '../services/patients';
import LoadingSpinner from '../components/LoadingSpinner';

const PatientList = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await getPatients({ search: searchTerm });
                setPatients(res.results || res || []);
            } catch (err) {
                console.error("Error fetching patients", err);
            } finally {
                setLoading(false);
            }
        };

        const delayDebounceFn = setTimeout(() => {
            fetchPatients();
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    if (loading && patients.length === 0) return <LoadingSpinner />;

    return (
        <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">
                    Dossiers Patients
                </Typography>
                <Button variant="contained" startIcon={<Add />} sx={{ borderRadius: 2 }}>
                    Nouveau Patient
                </Button>
            </Box>

            <Card sx={{ borderRadius: 3, mb: 4 }}>
                <Box sx={{ p: 3, borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                    <TextField
                        fullWidth
                        placeholder="Rechercher un patient par nom ou prénom..."
                        variant="outlined"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search color="action" />
                                </InputAdornment>
                            ),
                            sx: { borderRadius: 2, bgcolor: 'background.default' }
                        }}
                    />
                </Box>
                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: 'background.default' }}>
                            <TableRow>
                                <TableCell><strong>ID Patient (UUID)</strong></TableCell>
                                <TableCell><strong>Nom</strong></TableCell>
                                <TableCell><strong>Sexe</strong></TableCell>
                                <TableCell><strong>Date de Naissance</strong></TableCell>
                                <TableCell align="right"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {patients.map((patient) => {
                                // Extract from FHIR format or flat format
                                const nameObj = patient.name ? patient.name[0] : null;
                                const familyName = patient.family_name || (nameObj ? nameObj.family : 'N/A');
                                const givenName = patient.given_name || (nameObj && nameObj.given ? nameObj.given[0] : '');
                                const uuid = patient.identifier || patient.id;

                                return (
                                    <TableRow key={uuid} hover>
                                        <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{uuid?.split('-')[0]}...</TableCell>
                                        <TableCell fontWeight="500">{familyName} {givenName}</TableCell>
                                        <TableCell>{patient.gender}</TableCell>
                                        <TableCell>{patient.birth_date || patient.birthDate}</TableCell>
                                        <TableCell align="right">
                                            <IconButton color="primary" onClick={() => navigate(`/patients/${uuid}`)}>
                                                <Visibility />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                            {patients.length === 0 && !loading && (
                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 5, color: 'text.secondary' }}>
                                        Aucun patient trouvé.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>
        </Box>
    );
};

export default PatientList;
