import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Card, Grid, Divider, Button, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import { ArrowBack, Person, MonitorHeart } from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getPatientById, getPatientObservations } from '../services/patients';
import LoadingSpinner from '../components/LoadingSpinner';

const PatientDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(null);
    const [observations, setObservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const [patientRes, obsRes] = await Promise.all([
                    getPatientById(id),
                    getPatientObservations(id)
                ]);
                setPatient(patientRes);
                setObservations(obsRes.results || obsRes || []);
            } catch (err) {
                console.error("Error fetching patient details", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return <LoadingSpinner />;
    if (!patient) return <Typography>Patient introuvable.</Typography>;

    // FHIR format parsing
    const nameObj = patient.name ? patient.name[0] : null;
    const familyName = patient.family_name || (nameObj ? nameObj.family : 'N/A');
    const givenName = patient.given_name || (nameObj && nameObj.given ? nameObj.given[0] : '');
    
    // Prepare chart data
    const hrData = observations
        .filter(obs => obs.observation_type === 'heart-rate' || obs.code?.coding?.[0]?.code === 'heart-rate')
        .map(obs => ({
            time: new Date(obs.effective_date || obs.effectiveDateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
            value: parseFloat(obs.value || obs.valueQuantity?.value || 0)
        })).reverse();

    return (
        <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
                Retour
            </Button>

            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <Card sx={{ p: 3, borderRadius: 3, textAlign: 'center' }}>
                        <Avatar sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: 'primary.light', color: 'primary.main' }}>
                            <Person sx={{ fontSize: 60 }} />
                        </Avatar>
                        <Typography variant="h5" fontWeight="bold">
                            {givenName} {familyName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            UUID: {patient.identifier || patient.id}
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography color="text.secondary">Sexe:</Typography>
                            <Typography fontWeight="500">{patient.gender}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography color="text.secondary">Naissance:</Typography>
                            <Typography fontWeight="500">{patient.birth_date || patient.birthDate}</Typography>
                        </Box>
                    </Card>
                </Grid>

                <Grid item xs={12} md={8}>
                    <Card sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                            <MonitorHeart color="error" />
                            <Typography variant="h6" fontWeight="bold">
                                Évolution du Rythme Cardiaque
                            </Typography>
                        </Box>
                        
                        {hrData.length > 0 ? (
                            <Box sx={{ height: 300 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={hrData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="time" />
                                        <YAxis domain={['auto', 'auto']} />
                                        <Tooltip contentStyle={{ borderRadius: 8 }} />
                                        <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </Box>
                        ) : (
                            <Typography color="text.secondary" align="center" sx={{ mt: 10 }}>
                                Aucune donnée de rythme cardiaque disponible.
                            </Typography>
                        )}
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default PatientDetails;
