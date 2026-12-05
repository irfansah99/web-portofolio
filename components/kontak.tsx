"use client";

import { useState } from "react";
import {
  IoLogoFacebook,
  IoLogoWhatsapp,
  IoLogoInstagram,
  IoLogoGithub,
  IoLogoLinkedin,
} from "react-icons/io";
import { MdEmail, MdContentCopy, MdCheck } from "react-icons/md";

const contacts = [
  {
    name: "Email",
    value: "irfansyah3657@gmail.com",
    href: "mailto:irfansyah3657@gmail.com",
    icon: MdEmail,
    hoverText: "group-hover:text-red-400",
    copyable: true,
  },
  {
    name: "WhatsApp",
    value: "+62 856-9720-2457",
    href: "https://wa.me/6285697202457",
    icon: IoLogoWhatsapp,
    hoverText: "group-hover:text-green-400",
    copyable: true,
  },
  {
    name: "LinkedIn",
    value: "Irfan Sah Ramadhani",
    href: "https://www.linkedin.com/in/irfan-sah-ramadhani-a15411382/",
    icon: IoLogoLinkedin,
    hoverText: "group-hover:text-sky-400",
    copyable: false,
  },
  {
    name: "GitHub",
    value: "github.com/irfansah99",
    href: "https://github.com/irfansah99",
    icon: IoLogoGithub,
    hoverText: "group-hover:text-slate-300",
    copyable: false,
  },
  {
    name: "Instagram",
    value: "@irfansahramadhani",
    href: "https://www.instagram.com/irfansahramadhani?rpxt=MTh4NHhpMnRreGxnZQ==",
    icon: IoLogoInstagram,
    hoverText: "group-hover:text-pink-400",
    copyable: false,
  },
  {
    name: "Facebook",
    value: "Irfan Syah",
    href: "https://www.facebook.com/share/1AEr3j4FNc/",
    icon: IoLogoFacebook,
    hoverText: "group-hover:text-blue-400",
    copyable: false,
  },
];

export default function Kontak() {
  const [copiedValue, setCopiedValue] = useState("");

  const handleCopy = async (text : any) => {
    await navigator.clipboard.writeText(text);
    setCopiedValue(text);
    setTimeout(() => setCopiedValue(""), 2000);
  };

  return (
    <section className="mx-auto w-[85vw] max-w-5xl py-12 text-white">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold md:text-4xl">Kontak</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/80">
          Saya terbuka terhadap kesempatan kerja dan kolaborasi di bidang
          pengembangan aplikasi web.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((item) => {
          const Icon = item.icon;
          const isExternal = item.href.startsWith("http");
          const isCopied = copiedValue === item.value;

          return (
            <div
              key={item.name}
              className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition duration-300 hover:border-cyan-400/50 hover:bg-white/15"
            >
              <a
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="flex min-w-0 flex-1 items-center gap-3.5"
              >
                <Icon
                  className={`shrink-0 text-3xl text-white transition-colors duration-300 ${item.hoverText}`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="truncate text-xs text-white/70">{item.value}</p>
                </div>
              </a>

              {item.copyable && (
                <button
                  type="button"
                  onClick={() => handleCopy(item.value)}
                  aria-label={`Salin ${item.name}`}
                  className="ml-2 rounded-lg border border-white/15 bg-white/5 p-2 text-xs text-white/80 transition hover:border-cyan-400/50 hover:text-white"
                >
                  {isCopied ? (
                    <span className="flex items-center gap-1 text-cyan-300">
                      <MdCheck className="text-base" />
                      Tersalin
                    </span>
                  ) : (
                    <MdContentCopy className="text-base" />
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
