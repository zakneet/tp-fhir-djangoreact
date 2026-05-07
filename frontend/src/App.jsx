import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeContextProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { AnimatePresence } from 'framer-motion';

import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PatientList from './pages/PatientList';
import PatientDetails from './pages/PatientDetails';
import ObservationList from './pages/ObservationList';

function App() {
    return (
        <ThemeContextProvider>
            <AuthProvider>
                <BrowserRouter>
                    <AnimatePresence mode="wait">
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            
                            <Route path="/" element={
                                <ProtectedRoute>
                                    <MainLayout />
                                </ProtectedRoute>
                            }>
                                <Route index element={<Navigate to="/dashboard" replace />} />
                                <Route path="dashboard" element={<Dashboard />} />
                                <Route path="patients" element={<PatientList />} />
                                <Route path="patients/:id" element={<PatientDetails />} />
                                <Route path="observations" element={<ObservationList />} />
                            </Route>
                        </Routes>
                    </AnimatePresence>
                </BrowserRouter>
            </AuthProvider>
        </ThemeContextProvider>
    );
}

export default App;
