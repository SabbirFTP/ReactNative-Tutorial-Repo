/**
 * Sample Bare React Native App Boilerplate
 * https://github.com/ftpsofts/rn-framework
 * @author FTPSoft <MD Al Fariya Zisun>
 * @format
 */

import {createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { HomeScreen, CurrencyScreen } from './src/screens';

const RootStack = createNativeStackNavigator({
	screens: {
		Home: {
			screen: HomeScreen,
			options: { title: 'Welcome' },
		},
		Currency: {
			screen: CurrencyScreen,
		},
	},
});


const Navigation = createStaticNavigation(RootStack);


function App() {
	return <Navigation />;
}

export default App;
