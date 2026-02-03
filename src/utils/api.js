import axios from 'axios';

const apiClient = axios.create( {
    baseURL: 'https://api.example.com',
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