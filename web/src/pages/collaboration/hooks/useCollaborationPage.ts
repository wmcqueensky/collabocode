import { useCallback, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { sessionService } from "../../../services/sessionService";
import { supabase } from "../../../lib/supabase";
import { getFileExtension } from "../constants";

// Modular hooks
import { useCollaborationUser } from "./useCollaborationUser";
import { useCollaborationSession } from "./useCollaborationSession";
import { useCollaborationUI } from "./useCollaborationUI";
import { useCollaborationTimer } from "./useCollaborationTimer";
import { useCollaborationYjs } from "./useCollaborationYjs";
import { useCollaborationSubmission } from "./useCollaborationSubmission";

export function useCollaborationPage() {
	const { sessionId } = useParams<{ sessionId: string }>();
	const navigate = useNavigate();

	// User hook
	const {
		currentUserId,
		currentUserName,
		loading: userLoading,
	} = useCollaborationUser();

	// Session hook
	const {
		session,
		participants,
		loading: sessionLoading,
		error,
		showWaitingLobby,
		testCases,
		starterCode,
		hasClickedSubmit,
		hasSubmitted,
		setHasClickedSubmit,
		setHasSubmitted,
		handleStartSession,
	} = useCollaborationSession({
		sessionId,
		currentUserId,
	});

	// UI hook
	const {
		isChatOpen,
		isMicOn,
		activeProblemTab,
		mobileView,
		isMobile,
		toggleChat,
		toggleMic,
		setActiveProblemTab,
		setMobileView,
	} = useCollaborationUI();

	// Yjs collaboration hook
	const { collaborationDoc, isYjsConnected, remoteCursors, getCurrentCode } =
		useCollaborationYjs({
			sessionId,
			currentUserId,
			currentUserName,
			starterCode,
		});

	// Submission hook with timer callback
	const handleTimeUp = useCallback(async () => {
		if (!hasClickedSubmit) {
			// Auto-submit when time is up
			// We'll trigger this through the submission hook
		}
	}, [hasClickedSubmit]);

	const {
		output,
		showWaitingModal,
		isProcessingFinalSubmission,
		handleRun,
		handleRunTest,
		handleSubmit,
		processFinalSubmission,
	} = useCollaborationSubmission({
		sessionId,
		session,
		testCases,
		getCurrentCode,
		onSubmitStart: () => {
			setHasClickedSubmit(true);
		},
	});

	// Timer hook
	const { seconds, timeStr } = useCollaborationTimer({
		session,
		showWaitingLobby,
		hasClickedSubmit,
		onTimeUp: handleTimeUp,
	});

	// Ref to prevent re-entry into processFinalSubmission across interval ticks
	const submissionInProgressRef = useRef(false);

	// Subscribe to check if all participants are ready for final submission
	useEffect(() => {
		if (!sessionId || showWaitingLobby || !hasClickedSubmit || hasSubmitted)
			return;

		const interval = setInterval(async () => {
			if (submissionInProgressRef.current) return;

			const participants =
				await sessionService.getSessionParticipants(sessionId);
			const joinedParticipants = participants.filter(
				(p) => p.status === "joined",
			);

			// If current user already has final_submission set, stop the interval
			const myParticipant = joinedParticipants.find(
				(p) => p.user_id === currentUserId,
			);
			const myTestResults = myParticipant?.test_results as any;
			if (myTestResults?.final_submission) {
				setHasSubmitted(true);
				return;
			}

			const allReadyToSubmit = joinedParticipants.every((p) => {
				const testResults = p.test_results as any;
				return testResults?.ready_to_submit || testResults?.final_submission;
			});

			if (allReadyToSubmit && joinedParticipants.length > 0) {
				submissionInProgressRef.current = true;
				console.log("All participants ready - processing final submission");
				try {
					await processFinalSubmission();
					setHasSubmitted(true); // Stop the interval after success
				} finally {
					submissionInProgressRef.current = false;
				}
			}
		}, 2000);

		return () => clearInterval(interval);
	}, [
		sessionId,
		showWaitingLobby,
		hasClickedSubmit,
		hasSubmitted,
		currentUserId,
		processFinalSubmission,
		setHasSubmitted,
	]);

	// Handle all submitted - navigate to collaboration summary
	const handleAllSubmitted = useCallback(() => {
		navigate(sessionId ? `/collaboration-summary/${sessionId}` : "/explore");
	}, [navigate, sessionId]);

	// Fallback polling: if realtime misses the "completed" event, poll every 3s
	useEffect(() => {
		if (!sessionId || !hasClickedSubmit) return;

		const interval = setInterval(async () => {
			const { data } = await supabase
				.from("sessions")
				.select("status")
				.eq("id", sessionId)
				.single();

			if (data?.status === "completed") {
				navigate(`/collaboration-summary/${sessionId}`);
			}
		}, 3000);

		return () => clearInterval(interval);
	}, [sessionId, hasClickedSubmit, navigate]);

	// Get file info for editor
	const getFileInfo = () => {
		if (!session || !sessionId) return null;
		return {
			id: sessionId,
			filename: `solution.${getFileExtension(session.language)}`,
			language: session.language,
			content: starterCode,
		};
	};

	return {
		// Session state
		sessionId,
		session,
		participants,
		loading: sessionLoading || userLoading,
		error,
		currentUserId,
		currentUserName,
		showWaitingLobby,

		// Timer state
		seconds,
		timeStr,

		// Yjs collaboration state
		collaborationDoc,
		isYjsConnected,
		remoteCursors,

		// Editor state
		starterCode,
		output,
		testCases,

		// UI state
		isChatOpen,
		isMicOn,
		activeProblemTab,
		mobileView,
		isMobile,

		// Submission state
		hasClickedSubmit,
		hasSubmitted,
		showWaitingModal,
		isProcessingFinalSubmission,

		// Actions
		handleStartSession,
		handleRun,
		handleRunTest,
		handleSubmit,
		handleAllSubmitted,
		toggleChat,
		toggleMic,
		setActiveProblemTab,
		setMobileView,

		// Utilities
		getFileInfo,
		navigate,
	};
}
