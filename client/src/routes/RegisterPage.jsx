import { SignUp } from "@clerk/clerk-react";
import AuthShell, { clerkAppearance } from "../components/AuthShell";

const RegisterPage = () => (
  <AuthShell
    title="Join Israelite Music"
    text="Create a free account to save songs and comment on the music you love."
  >
    <SignUp signInUrl="/login" appearance={clerkAppearance} />
  </AuthShell>
);

export default RegisterPage;
