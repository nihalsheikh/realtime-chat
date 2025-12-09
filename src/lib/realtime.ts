import { InferRealtimeEvents, Realtime } from "@upstash/realtime";
import z from "zod/v4";
import { redis } from "./redis";

// what is user sending? -> message
const message = z.object({
	id: z.string(),
	sender: z.string(),
	text: z.string(),
	timestamp: z.number(),
	roomId: z.string(),
	token: z.string().optional(),
});

// what to do with message? -> display it, then destroy after Chat room destructs
const schema = {
	chat: {
		message,
		destroy: z.object({
			isDestoyed: z.literal(true),
		}),
	},
};

export const realtime = new Realtime({ schema, redis });

// Making typesafe on the client side
export type RealtimeEvents = InferRealtimeEvents<typeof realtime>;

export type Message = z.infer<typeof message>;
