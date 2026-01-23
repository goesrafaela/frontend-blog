import { createContext } from "react";

export type User = { id: number; name: string; email: string };

export type AuthContextType = {
    user: User | null;
    isAuth: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextType>(
    {} as AuthContextType
);
