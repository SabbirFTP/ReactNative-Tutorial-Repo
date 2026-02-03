import { StyleSheet, Text } from 'react-native';
import Layout from '../components/templates/Layout';
import Component1 from '../components/Home/Component1';
import { useState, useEffect } from 'react';
import apiClient from '../utils/api';

const HomeScreen = () => {

    const [ currencies, setCurrencies ] = useState( null );

    useEffect(() => {
        const getCurrencies = async () => {
            let response = await apiClient.get( 'currencies.json' )
            if (response.status === 200) {
                setCurrencies( response.data )
            }
        }
        getCurrencies();
    }, []);

    if ( currencies === null ) {
        return (
            <Text>No currency found</Text>
        )
    }
    

    return (
        <Layout screenName={ "Home Screen" } style={styles.container}>
            <Component1 currencies={ currencies } />
        </Layout>
    );
};

const styles = StyleSheet.create( {
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
} );

export default HomeScreen;