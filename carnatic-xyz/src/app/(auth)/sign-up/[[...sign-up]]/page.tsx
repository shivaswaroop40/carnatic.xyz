import { SignUp } from "@clerk/nextjs";
import { AuthUnavailable } from "@/components/AuthUnavailable";
import { hasValidClerkKey } from "@/lib/clerk-key";

export default function SignUpPage() {
	if (!hasValidClerkKey()) return <AuthUnavailable />;
	return (
		<div className="flex min-h-screen items-center justify-center">
			<SignUp />
		</div>
	);
}
