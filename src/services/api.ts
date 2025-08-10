import axios from 'axios';

const API_KEY = 'YOUR_API_KEY'; // Replace with your actual API key
const BASE_URL = 'https://api.example.com'; // Replace with the actual API base URL

export const fetchHistoricalData = async (symbol: string, interval: string) => {
    try {
        const response = await axios.get(`${BASE_URL}/historical-data`, {
            params: {
                symbol,
                interval,
                apikey: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching historical data:', error);
        throw error;
    }
};

export const fetchCurrentPrice = async (symbol: string) => {
    try {
        const response = await axios.get(`${BASE_URL}/current-price`, {
            params: {
                symbol,
                apikey: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching current price:', error);
        throw error;
    }
};