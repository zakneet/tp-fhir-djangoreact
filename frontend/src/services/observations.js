import api from '../api/axiosConfig';

export const getObservations = async (params) => {
    const response = await api.get('observations/', { params });
    return response.data;
};

export const getObservationById = async (id) => {
    const response = await api.get(`observations/${id}/`);
    return response.data;
};

export const createObservation = async (observationData) => {
    const response = await api.post('observations/', observationData);
    return response.data;
};

export const updateObservation = async (id, observationData) => {
    const response = await api.put(`observations/${id}/`, observationData);
    return response.data;
};

export const deleteObservation = async (id) => {
    const response = await api.delete(`observations/${id}/`);
    return response.data;
};
