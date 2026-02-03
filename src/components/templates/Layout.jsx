import { View, Text, StyleSheet } from 'react-native';

const Layout = ( { screenName, style, children } ) => {
    return (
        <View style={ [ styles.container, style ] }>
            <Text style={ styles.text }>{ screenName }</Text>
            { children }
        </View>
    );
};

const styles = StyleSheet.create( {
    container: {
        padding: 20,
        backgroundColor: '#e0f7fa',
    },
    text: {
        fontSize: 20,
        color: '#00796b',
    },
} );

export default Layout;