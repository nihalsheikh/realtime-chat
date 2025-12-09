import { redis } from "@/lib/redis";
import { Elysia, t } from "elysia";
import { nanoid } from "nanoid";
import { authMiddleware } from "./auth";
import z from "zod";

// ChatRoom Self Destruction time
// time-limit: 10 min
const ROOM_TTL_SECONDS = 60 * 10;

const rooms = new Elysia({ prefix: "/room" }).post("/create", async () => {
	// Create an id for each room we create
	const roomId = nanoid();

	// Write into DB: Call the Upstash Redis db
	await redis.hset(`meta:${roomId}`, {
		// array of user's currently connected to this particular chat room
		// TODO: Only 2 people should be connected to a chat room
		connected: [],
		createdAt: Date.now(),
	});

	// Chat Room Deletion: Auto Sef-Destruction of Chat Room
	await redis.expire(`meta:${roomId}`, ROOM_TTL_SECONDS);

	return { roomId };
});

const messages = new Elysia({ prefix: "/messages" }).use(authMiddleware).post(
	"/",
	async ({ body, auth }) => {
		const { sender, text } = body;
		const { roomId, token, connected } = auth;

		// Check if room exists
		const roomExists = await redis.exists(`meta:${roomId}`);

		if (!roomExists) throw new Error("Room does not exist.");

		// create a room user is trying to send message to
	},
	{
		query: z.object({ roomId: z.string() }),
		body: z.object({
			sender: z.string().max(100),
			text: z.string().max(1000),
		}),
	}
);

const app = new Elysia({ prefix: "/api" }).use(rooms).use(messages);

export const GET = app.fetch;
export const POST = app.fetch;

export type App = typeof app;
