import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const linkIds = links.map((link) => link.id);

/** 모든 링크의 현재 클릭 수를 한 번에 돌려줍니다. 예: { counts: { github: 42, blog: 3 } } */
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 DB에서 새로 읽습니다.
  await connection();

  try {
    const docs = await getClicksCollection()
      .find({ _id: { $in: linkIds } })
      .toArray();

    const counts: Record<string, number> = Object.fromEntries(
      linkIds.map((id) => [id, 0]),
    );
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json(
      { counts },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패", error);
    return Response.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}

/** 링크 하나의 클릭 수를 1 올립니다. 요청 본문: { "id": "github" } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 목록에 있는 링크만 집계해서, 아무 값이나 DB에 쌓이지 않게 합니다.
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const doc = await getClicksCollection().findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("[clicks] 클릭 수 증가 실패", error);
    return Response.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
