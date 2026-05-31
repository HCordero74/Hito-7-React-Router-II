import { createContext, useState } from "react";

// Se crea el contexto
export const UserContext = createContext();

// Se crea el componente proveedor
export const UserProvider = ({ children }) => {
  // Se crea el token, que por defecto estará en true.
  const [token, setToken] = useState(true);

  // Se crea el método logout que cambie el estado del token a false.
  const logout = () => {
    setToken(false);
  };

  return (
    <UserContext.Provider value={{ token, logout, setToken }}>
      {children}
    </UserContext.Provider>
  );
};