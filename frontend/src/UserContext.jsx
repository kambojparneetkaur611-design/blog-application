import react from 'react';
import { children } from 'react';
const UserContext = react.createContext();
export default UserContext;


const UserContextProvider = ({ children }) => {
    const [user, setUser] = react.useState(null);
    const login = (userData) => {
        setUser(userData);
    }
    const logout = () => {
        setUser(null);
    }

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    )
}
export { UserContextProvider };