import { SignIn } from "@clerk/nextjs";
import { AuthUnavailable } from "@/components/AuthUnavailable";
import { hasValidClerkKey } from "@/lib/clerk-key";

export default function SignInPage() {
	if (!hasValidClerkKey()) return <AuthUnavailable />;
	return (
		<div className="flex min-h-screen items-center justify-center">
			<SignIn />
		</div>
	);
}
