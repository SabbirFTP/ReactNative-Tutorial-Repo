import { StyleSheet } from 'react-native';
import Layout from '../components/templates/Layout';
import CurrencyComp from '../components/Currency/CurrencyComp';

const CurrencyScreen = () => {
    return (
        <Layout screenName={ "Currency Screen" } style={styles.container}>
            <CurrencyComp />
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

export default CurrencyScreen;