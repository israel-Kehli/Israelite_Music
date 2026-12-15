import { SignIn } from "@clerk/clerk-react";
import AuthShell, { clerkAppearance } from "../components/AuthShell";

const LoginPage = () => (
  <AuthShell
    title="Welcome back"
    text="Sign in to save songs and join the conversation on every track."
  >
    <SignIn signUpUrl="/register" appearance={clerkAppearance} />
  </AuthShell>
);

export default LoginPage;
