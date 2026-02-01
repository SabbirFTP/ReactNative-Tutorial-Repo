import { createStorage } from "../utils/funs";

/**
 * Authentication Store
 * isLoggedIn: boolean - Indicates if the user is logged in
 * token: string|null - Authentication token
 * userInfo: object|null - Information about the user
 * expiry: number|null - Token expiry timestamp
 * login: function - Function to log in the user
 * logout: function - Function to log out the user
 */
const useAuth = createStorage( "auth", ( set ) => ( {
    isLoggedIn: false,
    token: null,
    userInfo: null,
    expiry: null,
    login: ( { token, userInfo, expiry } ) => set( {
        isLoggedIn: true,
        token,
        userInfo,
        expiry,
    } ),
    logout: () => set( {
        isLoggedIn: false,
        token: null,
        userInfo: null,
        expiry: null,
    } ),
} ) );

export default useAuth;