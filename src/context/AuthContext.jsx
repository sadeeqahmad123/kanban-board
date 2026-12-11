import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem("authUser");

        if(savedUser){
            setUser(JSON.parse(savedUser));
        }

        setLoading(false);
    }, []);

    const register = (name, email, password, role = "user") => {
        const users = JSON.parse(localStorage.getItem("users")) || [] ;

        const existingUser = users.find((user) => user.email === email);

        if(existingUser) {

            return {
                success: false ,
                message: "Email is already registered!"
            };

        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            role
        };

        users.push(newUser);

        localStorage.setItem("users" , JSON.stringify(users));

        return {
            success: true ,
            message: "Registration sccuessful."
        };
    };

    const login = (email, password) => {
        
        const users = JSON.parse(localStorage.getItem("users")) || [] ;

        const foundUser = users.find((user) => user.email === email && user.password === password);

        if(!foundUser){
            return {
                success: false , 
                message: "Invalid email or password!"
            };
        }

        const { password: userPassword , ...safeUser } = foundUser;

        setUser(safeUser);

        localStorage.setItem("authUser" , JSON.stringify(safeUser));

        return {
            success: true , 
            user: safeUser
        };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("authUser")
    };

    return (
        <AuthContext.Provider value={{user, loading, register, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
};