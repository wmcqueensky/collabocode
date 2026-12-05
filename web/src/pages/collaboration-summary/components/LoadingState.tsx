import { Loader2 } from "lucide-react";

interface LoadingStateProps {
	message?: string;
}

export default function LoadingState({ message }: LoadingStateProps) {
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center">
			<div className="text-center">
				<Loader2
					className="text-purple-500 mx-auto mb-4 animate-spin"
					size={48}
				/>
				<div className="text-gray-900 text-xl">
					{message ?? "Loading collaboration summary..."}
				</div>
			</div>
		</div>
	);
}
