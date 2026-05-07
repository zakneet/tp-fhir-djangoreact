import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import { Delete } from '@mui/icons-material';
import { getObservations, deleteObservation } from '../services/observations';
import LoadingSpinner from '../components/LoadingSpinner';

const ObservationList = () => {
    const [observations, setObservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchObservations();
    }, []);

    const fetchObservations = async () => {
        try {
            const res = await getObservations();
            setObservations(res.results || res || []);
        } catch (err) {
            console.error("Error fetching observations", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm('Voulez-vous vraiment supprimer cette observation ?')) {
            try {
                await deleteObservation(id);
                fetchObservations();
            } catch (err) {
                console.error("Delete failed", err);
            }
        }
    };

    if (loading && observations.length === 0) return <LoadingSpinner />;

    return (
        <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">
                    Toutes les Observations
                </Typography>
            </Box>

            <Card sx={{ borderRadius: 3, mb: 4 }}>
                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: 'background.default' }}>
                            <TableRow>
                                <TableCell><strong>Type</strong></TableCell>
                                <TableCell><strong>Valeur</strong></TableCell>
                                <TableCell><strong>Unité</strong></TableCell>
                                <TableCell><strong>Patient (UUID)</strong></TableCell>
                                <TableCell><strong>Date</strong></TableCell>
                                <TableCell align="right"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {observations.map((obs) => {
                                // Handle FHIR or flat formats
                                const coding = obs.code?.coding?.[0];
                                const type = obs.observation_type || coding?.code || 'N/A';
                                
                                const vq = obs.valueQuantity || {};
                                const value = obs.value || vq.value || 'N/A';
                                const unit = obs.unit || vq.unit || '';
                                
                                const date = obs.effective_date || obs.effectiveDateTime || 'N/A';
                                
                                const patientRef = obs.subject?.reference || '';
                                const patientId = String(obs.patient || patientRef.replace('Patient/', ''));
                                
                                const id = obs.id || obs.identifier;

                                return (
                                    <TableRow key={id} hover>
                                        <TableCell>
                                            <Chip 
                                                label={type} 
                                                color={type === 'heart-rate' ? 'error' : type === 'temperature' ? 'warning' : 'primary'} 
                                                size="small" 
                                                variant="outlined"
                                            />
                                        </TableCell>
                                        <TableCell fontWeight="bold">{value}</TableCell>
                                        <TableCell>{unit}</TableCell>
                                        <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{patientId?.split('-')[0]}...</TableCell>
                                        <TableCell>{new Date(date).toLocaleString()}</TableCell>
                                        <TableCell align="right">
                                            <IconButton color="error" onClick={() => handleDelete(id)}>
                                                <Delete />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                            {observations.length === 0 && !loading && (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 5, color: 'text.secondary' }}>
                                        Aucune observation trouvée.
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

export default ObservationList;
