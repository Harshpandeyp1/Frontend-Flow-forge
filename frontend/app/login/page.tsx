import AuthShell from "@/component/auth/AuthShell";
import LoginForm from "@/component/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Log in to your FlowForge account and continue building."
      footerText="Don't have an account?"
      footerLinkText="Create account"
      footerLink="/register"
    >
      <LoginForm />
    </AuthShell>
  );
}
