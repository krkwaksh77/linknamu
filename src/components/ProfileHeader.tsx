import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(166,94,46,0.35),0_4px_12px_-4px_rgba(166,94,46,0.18)] ring-1 ring-white/80">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={150}
          height={150}
          priority
          unoptimized
          className="h-[132px] w-[132px] rounded-full object-cover sm:h-[150px] sm:w-[150px]"
        />
      </div>
      <h1 className="mt-7 text-[26px] leading-tight font-bold tracking-[-0.02em] text-stone-800">
        {profile.name}
      </h1>
      <p className="mt-2.5 max-w-[300px] text-[15px] leading-relaxed text-stone-500">
        {profile.bio}
      </p>
    </header>
  );
}
