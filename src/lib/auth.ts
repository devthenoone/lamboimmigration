// src/lib/auth.ts
'use client';

import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import { auth, call } from './firebase';

// Wrapper for startSession Cloud Function
async function startSession(): Promise<void> {
  try {
    await call('startSession', {});
  } catch (error) {
    console.error("Error starting session:", error);
    // This is a non-critical error, so we don't rethrow it.
  }
}

// Sign in with email and password
export async function signIn(email: string, password: string): Promise<User> {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  startSession(); 
  return userCredential.user;
}

// Sign in with Google
export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  startSession(); 
  return result.user;
}

// Sign up with email and password
export async function signUp(email: string, password: string): Promise<User> {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
  // On sign-up, the onUserCreate trigger handles initial setup.
  // A session will be started on their first sign-in.
  return userCredential.user;
}

// Sign out
export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
}

// Listen for auth state changes
export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
