import { useUser, useClerk } from "@clerk/clerk-react";

export const useAuth = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const { signOut, openSignIn, openSignUp } = useClerk();

  const handleLogin = () => {
    openSignIn();
  };

  const handleRegister = () => {
    openSignUp();
  };

  const handleLogout = async () => {
    await signOut({ redirectUrl: "/" });
  };

  return {
    user: isSignedIn ? user : null,
    loading: !isLoaded,
    isAuthenticated: isSignedIn,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
};
