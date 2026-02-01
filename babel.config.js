api.cache( false )
module.exports = {
	plugins: [
		[ 
			'module:react-native-dotenv', 
			{
				moduleName: '@zsn',
				path: '.zsn',
				safe: true,
				allowUndefined: false,
				verbose: false,
			} 
		]
	],
	presets: [ 'module:@react-native/babel-preset' ],
};
