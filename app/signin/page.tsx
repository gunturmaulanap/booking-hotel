import { LoginGoogleButton } from "@/components/login-button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your account",
};
const SignInPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white w-96 mx-auto rounded-sm shadow p-8">
        <h2 className="text-4xl font-bold mb-1">Sign In</h2>
        <p className="font-medium mb-5 text-gray-500">
          Sign in to your account
        </p>
        <div className="py-4 text-center">
          <LoginGoogleButton />
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
