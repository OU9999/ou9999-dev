import Link from "next/link";
import type { ReactNode } from "react";
import { RssIcon } from "../svg/rss-icon";
import { MailIcon } from "../svg/mail-icon";
import { GithubIcon } from "../svg/github-icon";
import { FooterBrushFrame } from "./footer-brush-frame";

interface FooterLinkProps {
  icon: ReactNode;
  label: string;
  link: string;
  prefetch?: boolean;
}

const FooterLink = ({ icon, label, link, prefetch }: FooterLinkProps) => {
  return (
    <Link
      href={link}
      prefetch={prefetch}
      className="group flex min-h-11 min-w-11 items-center gap-3 font-brand text-base leading-6 text-google-paper transition-colors hover:text-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
    >
      <div className="h-5 w-5 fill-google-paper transition-colors group-hover:fill-white">
        {icon}
      </div>
      <span>{label}</span>
    </Link>
  );
};

const Footer = () => {
  return (
    <footer className="relative z-10 mt-16 w-full bg-transparent px-6 pb-8 text-google-paper md:mt-24 md:px-8 md:pb-10">
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-6 py-8 md:flex-row md:items-end md:justify-between md:gap-12 md:px-8 md:py-10">
        <FooterBrushFrame />

        <div className="relative z-10 max-w-[570px]">
          <p className="font-brand text-2xl font-normal leading-[30px] tracking-[0.18em] lining-nums text-google-paper">
            OU9999
          </p>
          <p className="mt-6 max-w-[560px] font-sans text-base leading-7 text-google-paper">
            Some thoughts only find their shape later
          </p>
        </div>

        <div className="relative z-10 w-full max-w-[390px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
            <FooterLink
              icon={<RssIcon />}
              label="RSS"
              link="/feed.xml"
              prefetch={false}
            />
            <FooterLink
              icon={<GithubIcon />}
              label="GitHub"
              link="https://github.com/OU9999"
            />
            <FooterLink
              icon={<MailIcon />}
              label="Mail"
              link="mailto:omh232323@gmail.com"
            />
          </div>
          <p className="mt-6 text-left font-sans text-sm leading-[22px] text-google-muted md:text-right">
            Built with Next.js + Vercel
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
