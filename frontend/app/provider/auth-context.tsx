import React, { createContext, useCallback } from "react";
import type { User } from "types";

// Define Types for State and Actions
type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

type AuthAction =
  | { type: "LOGIN"; payload: { user: User } }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean };

// Context Type Definition
interface AuthContextType extends AuthState {
  login: (email: string, password: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Initial State
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
};

// Reducer Function
// Handles all state transition based on dispatched actions
const reducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };
    case "LOGIN":
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
      };
    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
      };

    default:
      throw new Error(`Unkown type action, ${action}`);
  }
};

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = React.useReducer(reducer, initialState);
  const { user, isAuthenticated, isLoading } = state;

  const login = useCallback((email: string, password: string) => {
    console.log(email, password);
    // dispatch({
    //   type: "LOGIN",
    //   payload: { user: userData },
    // });
  }, []);

  const logout = useCallback(() => {
    console.log("logout");
    // dispatch({
    //   type: "LOGOUT",
    // });
  }, []);

  const values = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  const context = React.useContext(AuthContext);

  if (context === undefined) {
    throw new Error(`AuthContext was used outside of the AuthProvider`);
  }

  return context;
};

export { AuthProvider, useAuth };
