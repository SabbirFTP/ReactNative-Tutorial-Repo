import { View, Text } from 'react-native';
import NavButton from '../templates/NavigationButton';

const CurrencyComp = () => {
    return (
        <View>
            <Text>This is the Currency Screen</Text>
            <NavButton title="Go to Home" destination="Home" />
        </View>
    );
}

export default CurrencyComp;