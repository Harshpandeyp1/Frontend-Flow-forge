import AuthShell from "@/component/auth/AuthShell";
import RegisterForm from "@/component/auth/RegisterForm";
import GuestRoute from "@/component/auth/GuestRoute";

export default function RegisterPage() {
  return (
    <GuestRoute>
      <AuthShell
        title="Create your account"
        description="Start building intelligent workflows with FlowForge."
        footerText="Already have an account?"
        footerLinkText="Sign in"
        footerLink="/login"
      >
        <RegisterForm />
      </AuthShell>
    </GuestRoute>
  );
}