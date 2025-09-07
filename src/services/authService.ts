// services/authService.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db } from '../lib/firebase'

export interface RegisterData {
  email: string
  password: string
  fullName: string
}

export interface LoginData {
  email: string
  password: string
}

export const registerUser = async ({ email, password, fullName }: RegisterData) => {
  try {
    // Create user with email and password
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Update user profile with display name
    await updateProfile(user, {
      displayName: fullName
    })

    // Send email verification
    await sendEmailVerification(user)

    // Save additional user data to Firestore
    await setDoc(doc(db, 'users', user.uid), {
      fullName,
      email,
      createdAt: new Date().toISOString(),
      emailVerified: false
    })

    // Sign out the user immediately after registration
    await signOut(auth)

    return {
      success: true,
      user,
      message: "Account created successfully! Please check your email to verify your account before logging in."
    }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const loginUser = async ({ email, password }: LoginData) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Check if email is verified
    if (!user.emailVerified) {
      // Sign out the user since they're not verified
      await signOut(auth)
      
      return { 
        success: false, 
        error: "Please verify your email address before logging in. Check your inbox for the verification link.",
        needsVerification: true
      }
    }

    return { success: true, user: userCredential.user }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const logoutUser = async () => {
  try {
    await signOut(auth)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const resendEmailVerification = async () => {
  try {
    const user = auth.currentUser
    if (!user) throw new Error("User not authenticated")
   
    await sendEmailVerification(user, {
      url: `${window.location.origin}/login?verified=true`,
      handleCodeInApp: false
    })
   
    return {
      success: true,
      message: "Verification email sent! Please check your inbox."
    }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

// Additional helper function to check verification status
export const checkEmailVerification = async () => {
  try {
    const user = auth.currentUser
    if (!user) throw new Error("User not authenticated")
    
    // Reload user to get latest emailVerified status
    await user.reload()
    
    return {
      success: true,
      isVerified: user.emailVerified
    }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}