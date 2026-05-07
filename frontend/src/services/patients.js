import api from '../api/axiosConfig';

export const getPatients = async (params) => {
    const response = await api.get('patients/', { params });
    return response.data;
};

export const getPatientById = async (id) => {
    const response = await api.get(`patients/${id}/`);
    return response.data;
};

export const getPatientObservations = async (id, params) => {
    const response = await api.get(`patients/${id}/observations/`, { params });
    return response.data;
};

export const createPatient = async (patientData) => {
    const response = await api.post('patients/', patientData);
    return response.data;
};

export const updatePatient = async (id, patientData) => {
    const response = await api.put(`patients/${id}/`, patientData);
    return response.data;
};

export const deletePatient = async (id) => {
    const response = await api.delete(`patients/${id}/`);
    return response.data;
};
