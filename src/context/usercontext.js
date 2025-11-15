import React, { createContext, useState } from "react";
import UserContextProvider from "./context/usercontext"; // ✅ if file name is all lowercase

const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
export { UserContext };
