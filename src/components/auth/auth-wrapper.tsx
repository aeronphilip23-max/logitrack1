"use client"
import { useState, useEffect } from "react"
import { LoginPage } from "./login-page"
import { RegisterPage } from "./register-page"
import { LogiTrackDashboard } from "../logitrack-dashboard"
import { loginUser, logoutUser, resendEmailVerification } from "../../services/authService"

type AuthState = "login" | "register" | "authenticated"

interface User {
  email: string
  fullName: string
}

export function AuthWrapper() {
  const [authState, setAuthState] = useState<AuthState>("login")
  const [user, setUser] = useState<User | null>(null)
  const [loginError, setLoginError] = useState<string>("")
  const [showVerificationMessage, setShowVerificationMessage] = useState<boolean>(false)

  // Remove localStorage check since Firebase handles authentication state
  useEffect(() => {
    // Firebase will handle auth state persistence automatically
    // Remove localStorage usage as it's not needed with Firebase Auth
  }, [])

  const handleLogin = async (email: string, password: string) => {
    setLoginError("")
    setShowVerificationMessage(false)

    const result = await loginUser({ email, password })
    
    if (result.success && result.user) {
      const userData = {
        email: result.user.email!,
        fullName: result.user.displayName || "User",
      }
      setUser(userData)
      setAuthState("authenticated")
    } else {
      setLoginError(result.error || "Login failed")
      
      // Show verification message if user needs to verify email
      if ((result as any).needsVerification) {
        setShowVerificationMessage(true)
      }
    }
  }

  const handleRegister = (email: string, password: string, fullName: string) => {
    // Registration is handled in the RegisterPage component
    // After successful registration, user will be redirected to login
    console.log("Registration initiated for:", { email, fullName })
  }

  const handleLogout = async () => {
    const result = await logoutUser()
    if (result.success) {
      setUser(null)
      setAuthState("login")
      setLoginError("")
      setShowVerificationMessage(false)
    }
  }

  const handleResendVerification = async () => {
    const result = await resendEmailVerification()
    if (result.success) {
      alert(result.message)
    } else {
      alert("Failed to send verification email: " + result.error)
    }
  }

  if (authState === "authenticated" && user) {
    return <LogiTrackDashboard user={user} onLogout={handleLogout} />
  }

  if (authState === "register") {
    return <RegisterPage onRegister={handleRegister} onSwitchToLogin={() => setAuthState("login")} />
  }

  return (
    <LoginPage 
      onLogin={handleLogin} 
      onSwitchToRegister={() => setAuthState("register")}
      error={loginError}
      showVerificationMessage={showVerificationMessage}
      onResendVerification={handleResendVerification}
    />
  )
}