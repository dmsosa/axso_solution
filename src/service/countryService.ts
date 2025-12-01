import axios from "axios";

export type TCountryObject = {
    name: string,
    cca2: string
    ccn3: string,
    cioc: string,
    independent: boolean,
    status: string,
}
export const countriesApi = axios.create({
    baseURL: 'https://restcountries.com/v3.1/',
    headers: { 'Custom': 'DuviValue' }
 });

export async function fetchCountryCode(countryName: string ): Promise<{ name: string, code: string }> {
    try {
        const { data } = await countriesApi.get(`name/${countryName}`);
        const countryArray = data as TCountryObject[];
        const country = countryArray[0];
        if (!country || !country.cca2) {
            throw new Error('Error while getting country code');
        }
        const { name, cca2 } = country;
        
        return { name, code: cca2.toLowerCase() };
    }
    catch (error) {
        console.log(error);
        throw error;
    }
} 