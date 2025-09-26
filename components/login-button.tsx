import { signIn } from "@/auth";
import { FcGoogle } from "react-icons/fc";

export const LoginGoogleButton = () => {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google");
      }}
    >
      <button className="flex items-center gap-2 justify-center bg-blue-700 text-white font-medium py-3 px-6 text-base rounded-sm hover:bg-blue-600 cursor-pointer">
        <FcGoogle className="size-6" />
        Sign In With Google
      </button>
    </form>
  );
};
