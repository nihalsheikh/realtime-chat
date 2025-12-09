import { NextRequest, NextResponse } from "next/server";
import { redis } from "./lib/redis";
import { nanoid } from "nanoid";

export const proxy = async (req: NextRequest) => {
	// Check if user is allowed to join the chatroom.
	// Allow if authorized, else send them back to lobby
	const pathname = req.nextUrl.pathname;

	// find pathname using regex
	const roomMatch = pathname.match(/^\/room\/([^/]+)$/);

	if (!roomMatch) return NextResponse.redirect(new URL("/", req.url));

	const roomId = roomMatch[1];

	// who can access the chat room?
	// use Redis meta data we stored
	const meta = await redis.hgetall<{
		connected: string[];
		createdAt: number;
	}>(`meta:${roomId}`);

	if (!meta)
		return NextResponse.redirect(
			new URL("/?error=room-not-found", req.url)
		);

	// check if token already exists
	const existingToken = req.cookies.get("x-auth-token")?.value;

	// allow user to join the chat room
	if(existingToken && meta.connected.includes(existingToken)) return NextResponse.next()

	// If user is not allowed to join
	if(meta.connected.length >= 2) return NextResponse.redirect(new URL("/?error=room-full", req.url))

	// Authenticating user's with Authentication Token
	// these are arbitrary token that we write to Redis DB to get users which are connected
	const response = NextResponse.next();

	// generate token with nanoid
	const token = nanoid();

	// save the token with cookies in the user's browser
	response.cookies.set("x-auth-token", token, {
		path: "/",
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
	});

	// connect the user to the connected array in Redis DB with token
	await redis.hset(`meta:${roomId}`, {
		connected: [...meta.connected, token],
	});

	return response;
};

export const config = {
	matcher: "/room/:path*",
};
