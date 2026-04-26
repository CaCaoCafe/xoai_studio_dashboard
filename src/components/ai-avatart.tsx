"use client";
import Image from "next/image";
import AI_avt from "#/images/sparkle-ai.svg";

export default function AIAvatar() {
  return (
    <span className="bg-sidebar-accent rounded-full size-10 flex items-center justify-center shrink-0">
      <Image src={AI_avt} alt="AI Avatar" className="size-6 shrink-0" />
    </span>
  );
}
