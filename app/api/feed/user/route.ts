import { NextResponse } from "next/server";

type UserPost = {
  id: string;
  userId: string;
  type: "user";
  content: string;
  createdAt: string;
  reactions: {
    likes: number;
    celebrates: number;
    insightful: number;
  };
};

function generateUserPosts(userId: string, limit: number): UserPost[] {
  const now = Date.now();
  const posts: UserPost[] = [];
  const safeLimit = Number.isFinite(limit) && limit > 0 && limit <= 100 ? limit : 10;
  for (let i = 0; i < safeLimit; i += 1) {
    posts.push({
      id: `${userId}-${now - i}`,
      userId,
      type: "user",
      content: `User ${userId} post #${i + 1}: simulated portfolio update and thoughts.`,
      createdAt: new Date(now - i * 120_000).toISOString(),
      reactions: {
        likes: Math.floor(Math.random() * 150),
        celebrates: Math.floor(Math.random() * 40),
        insightful: Math.floor(Math.random() * 60),
      },
    });
  }
  return posts;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const userId = url.searchParams.get("userId") || "u-123";
  const limitParam = url.searchParams.get("limit");
  const limit = limitParam ? Number(limitParam) : 10;

  const posts = generateUserPosts(userId, limit);
  return NextResponse.json({ posts });
}
