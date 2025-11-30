import axios, { type AxiosPromise } from "axios";

export const countriesApi = axios.create({
    baseURL: 'https://restcountries.com/v3.1/',
    headers: { 'Custom': 'DuviValue' }
 });

export async function fetchCountryCode(name: string ): AxiosPromise<{ name: string, code: string }> {
    try {
        const response = await countriesApi.get(`name/${name}`);
        console.log(response.data);
        return response;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
} 