import { attachDatabasePool } from "@vercel/functions";
import { MongoClient, type Collection } from "mongodb";

const DB_NAME = "linknamu";
const COLLECTION_NAME = "clicks";

/** 링크 하나의 클릭 수. _id에는 링크 id(예: "github")를 그대로 씁니다. */
export type ClickDoc = { _id: string; count: number };

// 개발 서버가 코드를 다시 불러와도 연결을 새로 만들지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
};

function getClient(): MongoClient {
  if (!globalForMongo._mongoClient) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error(
        "MONGODB_URI 환경 변수가 없습니다. .env.local(로컬) 또는 Vercel 환경 변수(배포)를 확인하세요.",
      );
    }
    const client = new MongoClient(uri, { appName: "linknamu" });
    // Vercel에서 함수가 쉬기 전에 놀고 있는 연결을 정리하도록 등록합니다. (로컬에서는 아무 일도 하지 않음)
    attachDatabasePool(client);
    globalForMongo._mongoClient = client;
  }
  return globalForMongo._mongoClient;
}

export function getClicksCollection(): Collection<ClickDoc> {
  return getClient().db(DB_NAME).collection<ClickDoc>(COLLECTION_NAME);
}
