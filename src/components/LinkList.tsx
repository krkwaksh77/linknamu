"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 비어 있고, 카드에는 0회로 보입니다.
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ counts: Counts }>;
      })
      .then((data) => setCounts(data.counts))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("클릭 수를 불러오지 못했습니다.", error);
      });

    return () => controller.abort();
  }, []);

  function addToCount(id: string, delta: number) {
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));
  }

  function handleClick(id: string) {
    // 누르는 즉시 +1을 보여 주고, 서버 응답이 오면 실제 값으로 맞춥니다.
    addToCount(id, 1);

    // keepalive: 새 탭이 열리거나 페이지를 떠나도 요청이 끝까지 전송됩니다.
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ id: string; count: number }>;
      })
      .then((data) => setCounts((prev) => ({ ...prev, [data.id]: data.count })))
      .catch((error: unknown) => {
        // 저장에 실패했으면 미리 올려 둔 +1을 되돌립니다.
        addToCount(id, -1);
        console.error("클릭 수를 저장하지 못했습니다.", error);
      });
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
