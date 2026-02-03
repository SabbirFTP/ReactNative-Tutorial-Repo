import { StyleSheet } from 'react-native';
import Layout from '../components/templates/Layout';
import Component1 from '../components/Home/Component1';

const HomeScreen = () => {
    return (
        <Layout screenName={ "Home Screen" } style={styles.container}>
            <Component1 />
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