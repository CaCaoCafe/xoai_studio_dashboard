"use client";
import Image from "next/image";
import AI_avt from "#/images/Sparkle AI.svg";

export default function AIAvatar() {
  return (
    <span className="bg-[#FFEEE0] rounded-full size-10 flex items-center justify-center shrink-0">
      <Image src={AI_avt} alt="AI Avatar" className="size-6 shrink-0" />
    </span>
  );
}
