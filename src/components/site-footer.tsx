"use client";

import { Separator } from "./ui/separator";
import Icon from "@mdi/react";
import {
  mdiFacebook,
  mdiInstagram,
  mdiLinkedin,
  mdiPinterest,
  mdiYoutube,
} from "@mdi/js";
import Link from "next/link";
import ZaloIcon from "#/zalo-icon.svg";
import Image from "next/image";
import { Button } from "./ui/button";
import Banner from "#/images/banner.jpg";
import { cn } from "@/lib/utils";

const socialLinks = [
  {
    href: "https://www.facebook.com/VictoryConsjsc/",
    icon: mdiFacebook,
    title: "Facebook",
  },
  {
    href: "https://www.instagram.com/victoryconsjsc/",
    icon: mdiInstagram,
    title: "Instagram",
  },
  {
    href: "https://www.linkedin.com/in/victorycons-jsc-874138313/",
    icon: mdiLinkedin,
    title: "LinkedIn",
  },
  {
    href: "https://www.pinterest.com/VictoryConsJSC/",
    icon: mdiPinterest,
    title: "Pinterest",
  },
  {
    href: "https://www.youtube.com/@VictoryConsJSC",
    icon: mdiYoutube,
    title: "YouTube",
  },
];

export default function SiteFooter() {
  return (
    <footer
      className={cn(
        "bg-background dark:bg-sidebar w-full py-10 px-6",
        "bg-[url(/images/banner-footer.png)] bg-right bg-no-repeat bg-cover dark:bg-none"
      )}
    >
      <p className="text-primary font-bold text-[22px]">
        Công Ty Cổ Phần VictoryCons
      </p>

      <div className="mt-4 flex flex-col gap-2 text-sm font-semibold text-shadow-sm lg:text-shadow-none">
        <p>
          <span className="text-muted-foreground">Trụ sở chính: </span>Số 21,
          Đường số 39, Khu phố 1, Phường An Khánh, TP. Hồ Chí Minh
        </p>

        <div className="flex flex-col lg:flex-row gap-0.5 lg:gap-4 lg:h-5">
          <p>
            <span className="text-muted-foreground">Email: </span>
            info@victorycons.com.vn
          </p>

          <Separator className="bg-[#00000061]" orientation="vertical" />

          <p>
            <span className="text-muted-foreground">Hotline: </span>
            0283.840.5555
          </p>

          <Separator className="bg-[#00000061]" orientation="vertical" />

          <p>
            <span className="text-muted-foreground">Bảo hành, bảo trì: </span>
            0283.840.6666
          </p>

          <Separator className="bg-[#00000061]" orientation="vertical" />

          <p>
            <span className="text-muted-foreground">Kinh doanh: </span>
            098.488.5581
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-6 items-center">
        {socialLinks.map((link, index) => (
          <Button key={index} size="icon" asChild variant="link">
            <Link
              key={index}
              href={link.href}
              prefetch={false}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span role="img" aria-label={link.title} className="inline-block">
                <Icon path={link.icon} className="size-10!" />
              </span>
            </Link>
          </Button>
        ))}
        <Link
          href="https://zalo.me/0984885581"
          prefetch={false}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={ZaloIcon}
            alt="Zalo"
            className="size-10"
            priority
            unoptimized
          />
        </Link>
      </div>
    </footer>
  );
}
