import { createContext, useContext, useEffect, useState } from "react";
import * as authAPI from "../api/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        // Get new access token using refresh token cookie
        const refreshRes = await authAPI.refreshToken();

setAccessToken(refreshRes.data.accessToken);
localStorage.setItem(
  "accessToken",
  refreshRes.data.accessToken
);
        // Get logged in user
        const meRes = await authAPI.getMe();

        setUser(meRes.data.user);
      } catch (err) {
       setUser(null);
setAccessToken(null);
localStorage.removeItem("accessToken");
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        accessToken,
        setAccessToken,
        loading,
        setLoading,
        authAPI,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);