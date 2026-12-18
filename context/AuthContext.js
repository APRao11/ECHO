"use client";

import { createContext, useContext, useEffect, useReducer } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
  signOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

const AuthContext = createContext();

// At the start we don't know yet if someone is logged in,
// so loading is true until Firebase tells us.
const initialState = {
  user: null,
  loading: true,
};

// The reducer: gets the old state and an action, returns the NEW state.
function authReducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { user: action.user, loading: false };

    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Firebase calls this function every time the user logs in or logs out
  // (and once when the page opens). It also remembers the login after a refresh.
  useEffect(() => {
    const stopListening = onAuthStateChanged(auth, (firebaseUser) => {
      dispatch({ type: "SET_USER", user: firebaseUser });
    });

    // When this component is removed, stop listening.
    return stopListening;
  }, []);

  // Create a new account, then save the person's name on it.
  async function signUp(name, email, password) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });
    // Send the updated user again so the Navbar shows the name straight away.
    dispatch({ type: "SET_USER", user: auth.currentUser });
  }

  async function logIn(email, password) {
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function logInWithGoogle() {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  }

  async function logOut() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        loading: state.loading,
        signUp,
        logIn,
        logInWithGoogle,
        logOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}