import { createMMKV } from 'react-native-mmkv'
import { ENC_KEY } from '@zsn';

const mmkvStorage = createMMKV ( 
    {
        id: 'ftps-rn-storage',
        encryptionKey: ENC_KEY || undefined,
    } 
);

const MMKVStorage = {
    getItem: async ( key ) => {
        const value = mmkvStorage.getString( key );
        return value !== undefined ? value : null;
    },
    setItem: async ( key, value ) => {
        mmkvStorage.set( key, value );
    },
    removeItem: async ( key ) => {
        mmkvStorage.remove( key );
    },
};

export default MMKVStorage;