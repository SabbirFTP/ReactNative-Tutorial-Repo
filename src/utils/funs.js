import { create } from "zustand";
import { persist } from "zustand/middleware";
import { shallow } from "zustand/vanilla/shallow";
import MMKVStorage from "../utils/mmkvStorage";

/**
 * Creates a Zustand store with optional persistence.
 *
 * @param {string} name - The name of the storage for persistence.
 * @param {function} callback - A function that receives the `set` method and returns the initial state and actions.
 * @param {boolean} [persistant=true] - Whether to enable persistence for the store.
 * @returns {object} - The created Zustand store.
 */
const createStorage = ( name, callback, persistant = true ) => {
    return create ( 
        persistant ? persist ( ( set ) => ( callback( set ) ), {
            name,
            storage: MMKVStorage,
            partialize: ( state ) => ( { ...state } ),
            compare: ( oldState, newState ) => shallow( oldState, newState ),
        } ) : ( set ) => callback ( set )
    );
};

export { createStorage };