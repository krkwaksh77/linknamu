import type { LinkItem } from "@/data/profile";

const numberFormat = new Intl.NumberFormat("ko-KR");

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="grid w-full grid-cols-[4rem_1fr_4rem] items-center rounded-[20px] border border-white/70 bg-white/45 px-5 py-[18px] text-[15px] font-semibold tracking-[-0.01em] text-stone-700 shadow-[0_8px_24px_-12px_rgba(166,94,46,0.25)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(166,94,46,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8a27a] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* 제목이 카드 정가운데에 오도록 오른쪽 숫자와 같은 너비의 빈 칸을 둡니다. */}
      <span aria-hidden />
      <span className="truncate text-center">{link.title}</span>
      <span className="justify-self-end rounded-full bg-white/75 px-2.5 py-1 text-xs leading-none font-semibold text-stone-600 tabular-nums ring-1 ring-stone-900/5">
        <span className="sr-only">클릭 수 </span>
        {numberFormat.format(count)}회
      </span>
    </a>
  );
}
