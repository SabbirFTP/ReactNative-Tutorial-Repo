import { Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const NavButton = ({ title, destination, style }) => {
    const navigation = useNavigation();
    return (
        <Button
            title={title}
            onPress={() => navigation.navigate(destination)}
            style={style}
        />
    );
}

export default NavButton;