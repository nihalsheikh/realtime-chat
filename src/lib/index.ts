import { ANIMALS } from "@/constants";
import { nanoid } from "nanoid";

// Generate Username
export const generateUsername = () => {
	const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];

	// return a custom username. This will be generated each time a user makes a chat room
	return `anonymous-${word}-${nanoid(5)}`;
};

// Format Time
export const formatTimeRemaining = (seconds: number) => {
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;

	return `${mins}:${secs.toString().padStart(2, "0")}`;
};
