import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative flex flex-1 justify-center overflow-hidden px-6 pt-16 pb-20 sm:px-8 sm:pt-24">
      {/* 유리 카드 뒤로 은은하게 비치는 장식용 빛 번짐 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-[85%] rounded-full bg-[#ffd9b8]/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[42%] left-1/2 h-80 w-80 translate-x-[5%] rounded-full bg-[#ffc9a6]/45 blur-3xl"
      />

      <div className="relative flex w-full max-w-[420px] flex-col items-center">
        <ProfileHeader profile={profile} />
        <ul className="mt-12 flex w-full flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
