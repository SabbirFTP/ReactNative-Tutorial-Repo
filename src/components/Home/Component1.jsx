import { View, Text } from 'react-native';
import NavButton from '../templates/NavigationButton';

const Component1 = () => {
    return (
        <View>
            <Text>This is the Home Screen</Text>
            <NavButton title="Go to Currency" destination="Currency" />
        </View>
    );
}

export default Component1;