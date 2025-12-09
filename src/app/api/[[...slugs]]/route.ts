import { Message, realtime } from "@/lib/realtime";
import { redis } from "@/lib/redis";
import { Elysia } from "elysia";
import { nanoid } from "nanoid";
import z from "zod";
import { authMiddleware } from "./auth";

// ChatRoom Self Destruction time
// time-limit: 10 min
const ROOM_TTL_SECONDS = 60 * 10;

const rooms = new Elysia({ prefix: "/room" })
	.post("/create", async () => {
		// Create an id for each room we create
		const roomId = nanoid();

		// Write into DB: Call the Upstash Redis db
		await redis.hset(`meta:${roomId}`, {
			// array of user's currently connected to this particular chat room
			// Only 2 people should be connected to a chat room
			connected: [],
			createdAt: Date.now(),
		});

		// Chat Room Deletion: Auto Sef-Destruction of Chat Room
		await redis.expire(`meta:${roomId}`, ROOM_TTL_SECONDS);

		return { roomId };
	})
	.use(authMiddleware)
	.get(
		"/ttl",
		async ({ auth }) => {
			const ttl = await redis.ttl(`meta:${auth.roomId}`);

			return { ttl: ttl > 0 ? ttl : 0 };
		},
		{ query: z.object({ roomId: z.string() }) }
	)
	.delete(
		"/",
		async ({ auth }) => {
			await realtime
				.channel(auth.roomId)
				.emit("chat.destroy", { isDestoyed: true });

			// Delete everything at the same time
			await Promise.all([
				redis.del(auth.roomId),
				redis.del(`meta:${auth.roomId}`),
				redis.del(`messages:${auth.roomId}`),
			]);
		},
		{ query: z.object({ roomId: z.string() }) }
	);

const messages = new Elysia({ prefix: "/messages" })
	.use(authMiddleware)
	.post(
		"/",
		async ({ body, auth }) => {
			const { sender, text } = body;
			const { roomId } = auth;

			// Check if room exists
			const roomExists = await redis.exists(`meta:${roomId}`);

			if (!roomExists) throw new Error("Room does not exist.");

			const message: Message = {
				id: nanoid(),
				sender,
				text,
				timestamp: Date.now(),
				roomId,
			};

			// add message to history in an array list
			await redis.rpush(`messages:${roomId}`, {
				...message,
				token: auth.token,
			});

			// start realtime chator communication
			await realtime.channel(roomId).emit("chat.message", message);

			// Chat destruction
			const remaining = await redis.ttl(`meta:${roomId}`);

			await Promise.all([
				redis.expire(`messages:${roomId}`, remaining),
				redis.expire(`history:${roomId}`, remaining),
				redis.expire(roomId, remaining),
			]);
		},
		{
			query: z.object({ roomId: z.string() }),
			body: z.object({
				sender: z.string().max(100),
				text: z.string().max(1000),
			}),
		}
	)
	.get(
		"/",
		async ({ auth }) => {
			const messages = await redis.lrange<Message>(
				`messages:${auth.roomId}`,
				0,
				-1
			);

			// Only send token of user sending message is the current User (yourself)
			return {
				messages: messages.map((msg) => ({
					...msg,
					token: msg.token === auth.token ? auth.token : undefined,
				})),
			};
		},
		{ query: z.object({ roomId: z.string() }) }
	);

const app = new Elysia({ prefix: "/api" }).use(rooms).use(messages);

export const GET = app.fetch;
export const POST = app.fetch;
export const DELETE = app.fetch;

export type App = typeof app;
