
import api from './api';

export const addReading = (readingData) => {
    return api.post('/readings', readingData);
};

export const getAllReadings = () => {
    return api.get('/readings');
};

export const getReadingById = (id) => {
    return api.get(`/readings/${id}`);
};

export const updateReading = (id, readingData) => {
    return api.put(`/readings/${id}`, readingData);
};

export const deleteReading = (id) => {
    return api.delete(`/readings/${id}`);
};