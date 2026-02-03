import axios from 'axios';

const apiClient = axios.create( {
    baseURL: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
} );

const get = async ( endpoint, headers = {}, params = {} ) => {
    try {
        const response = await apiClient.get( endpoint, { headers, params } );
        return response.data;
    } catch ( error ) {
        throw error;
    }
}

apiClient.getData = get;

export default apiClient;