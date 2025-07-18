import React, { createContext, useEffect, useState } from 'react';

import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import app from '../firebase/firebase.init';


export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const provider = new GoogleAuthProvider()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const auth = getAuth(app)

    // create user 
    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const googlePopUp = () => {
        return signInWithPopup(auth, provider)
    }

    // signIn User
    const signInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password);
    }


    const saveUserToDB = async (user) => {
        const userProfile = {
            name: user.displayName || "Unknown",
            email: user.email,
            photoURL: user.photoURL || ""
        };

        try {
            const res = await fetch('https://apartment-server-five.vercel.app/users', {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userProfile)
            });
            const data = await res.json();
            console.log("User saved/updated in DB:", data);
        } catch (error) {
            console.error("Error saving user to DB:", error);
        }
    };



    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false)
        })
        return () => [
            unsubscribe()
        ]

    }, [auth])
    const logOut = () => {
        return signOut(auth)
    }
    // info update
    const updateUser = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData)
    }



    const authData = {
        user,
        setUser,
        createUser,
        signInUser,
        logOut,
        loading,
        setLoading,
        updateUser,
        googlePopUp,
        saveUserToDB,
    }

    return <AuthContext value={authData}>{children}</AuthContext>

};

export default AuthProvider;