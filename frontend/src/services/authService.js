// src/services/authService.js
import { firebaseApp } from '../plugins/firebase'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth'

const auth = getAuth(firebaseApp)
const provider = new GoogleAuthProvider()

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, provider)
  const user = result.user

  return {
    name: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
  }
}

export async function logoutFirebase() {
  await signOut(auth)
}
