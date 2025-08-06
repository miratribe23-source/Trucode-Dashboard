import { createContext, useEffect, useState } from "react";



export const LoginContext = createContext();

export function LoginProvider({children}) {
    const [userLoggedIn, setIsUserLoggedIn] = useState(false);

   
    const value = {
        userLoggedIn,
        setIsUserLoggedIn    };

    return (
        <LoginContext.Provider
      
            value={value}
        >
            {children}
        </LoginContext.Provider>
    );
}



