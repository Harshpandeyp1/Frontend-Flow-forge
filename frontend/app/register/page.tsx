import AuthShell from "@/component/auth/AuthShell";
import RegisterForm from "@/component/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Start designing and orchestrating intelligent workflows."
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLink="/login"
    >
      <RegisterForm />
    </AuthShell>
  );
}