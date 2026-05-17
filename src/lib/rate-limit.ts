import { RateLimiterMemory } from 'rate-limiter-flexible';

const limiter = new RateLimiterMemory({
  points: 10, // 10 requests
  duration: 60, // per 60 seconds
});

export async function rateLimit(ip: string) {
  try {
    await limiter.consume(ip);
    return true;
  } catch (error) {
    return false;
  }
}
