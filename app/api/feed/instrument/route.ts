import { NextResponse } from "next/server";

type InstrumentPost = {
  id: string;
  instrumentId: string;
  type: "instrument";
  author: {
    id: string;
    name: string;
  };
  content: string;
  createdAt: string;
  likes: number;
  comments: number;
};

function generateInstrumentPosts(instrumentId: string, limit: number): InstrumentPost[] {
  const now = Date.now();
  const posts: InstrumentPost[] = [];
  const safeLimit = Number.isFinite(limit) && limit > 0 && limit <= 100 ? limit : 10;
  for (let i = 0; i < safeLimit; i += 1) {
    posts.push({
      id: `${instrumentId}-${now - i}`,
      instrumentId,
      type: "instrument",
      author: {
        id: `author-${(i % 5) + 1}`,
        name: `Analyst ${(i % 5) + 1}`,
      },
      content: `Instrument ${instrumentId} update #${
        i + 1
      }: simulated market insights and commentary.`,
      createdAt: new Date(now - i * 60_000).toISOString(),
      likes: Math.floor(Math.random() * 200),
      comments: Math.floor(Math.random() * 30),
    });
  }
  return posts;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const instrumentId = url.searchParams.get("instrumentId") || "1001";
  const limitParam = url.searchParams.get("limit");
  const limit = limitParam ? Number(limitParam) : 10;

  const posts = generateInstrumentPosts(instrumentId, limit);
  return NextResponse.json({ posts });
}
