import { useContext } from "react";

import { AuthContext, type AuthContextType } from "./auth.context";

export const useAuth = () => useContext<AuthContextType>(AuthContext);
