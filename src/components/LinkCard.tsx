import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-[20px] border border-white/70 bg-white/45 px-6 py-[18px] text-center text-[15px] font-semibold tracking-[-0.01em] text-stone-700 shadow-[0_8px_24px_-12px_rgba(166,94,46,0.25)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(166,94,46,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8a27a] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {link.title}
    </a>
  );
}
