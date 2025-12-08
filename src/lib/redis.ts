import { Redis } from "@upstash/redis";

// provide valid redis connection, by connecting the upstash .env vars
export const redis = Redis.fromEnv();
