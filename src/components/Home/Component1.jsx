import { View, Text, Button, ScrollView } from 'react-native';
import NavButton from '../templates/NavigationButton';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const Component1 = ( { currencies } ) => {

    const navigation = useNavigation();
    const [ currKeys, setCurrKeys ] = useState( [] )
    useEffect( () => {
        setCurrKeys( Object.keys( currencies ) );
    }, [currencies]);

    if ( currencies === null ) {
        return (
            <View>
                <Text>This is the Home Screen</Text>
                <Text>Currencies object is not coming to me</Text>
            </View>
        )
    }

    return (
        <View>
            <Text>This is the Home Screen</Text>
            <NavButton title="Go to Currency" destination="Currency" />
            <ScrollView style={{ backgroundColor: 'pink', }}>
                {
                    currKeys.map( currKey => (
                        <Button 
                            style={ { color: '#000000' } } 
                            title={ currKey + ":" + currencies[ currKey ] } 
                            onPress={() => {
                                navigation.navigate( 'Currency' )
                            }}
                        />
                    ) )
                }
            </ScrollView>
        </View>
    );
}

export default Component1;