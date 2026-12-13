
import api from './api';

export const getDailyReport = (date) => {
    return api.get(`/reports/daily?date=${date}`);
};

export const getMonthToDateReport = (date) => {
    return api.get(`/reports/month-to-date?date=${date}`);
};

export const getPreviousMonthReport = (date) => {
    return api.get(`/reports/previous-month?date=${date}`);
};