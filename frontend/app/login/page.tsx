import AuthShell from "@/component/auth/AuthShell";
import LoginForm from "@/component/auth/LoginForm";
import GuestRoute from "@/component/auth/GuestRoute";

export default function LoginPage() {
  return (
    <GuestRoute>
      <AuthShell
        title="Welcome back"
        description="Sign in to continue to FlowForge."
        footerText="Don't have an account?"
        footerLinkText="Create account"
        footerLink="/register"
      >
        <LoginForm />
      </AuthShell>
    </GuestRoute>
  );
}