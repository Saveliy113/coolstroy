"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Grip, Phone, X } from "lucide-react";
import { CONTACTS, MAIN_INFO, MENU } from "@/content/content";
import { buildWhatsappUrl } from "@/lib/forms";

const SCROLL_TARGET_KEY = "coolstroy_scroll_target";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const phoneHref = `tel:${CONTACTS.mobilePhone.replace(/\s+/g, "")}`;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const targetId = sessionStorage.getItem(SCROLL_TARGET_KEY);
    if (!targetId) return;
    sessionStorage.removeItem(SCROLL_TARGET_KEY);
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    });
  }, [pathname]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (
      !href.startsWith("/#") ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    const targetId = href.slice(2);
    if (!targetId) return;

    e.preventDefault();
    setMenuOpen(false);

    if (pathname === "/") {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      sessionStorage.setItem(SCROLL_TARGET_KEY, targetId);
      router.push("/");
    }
  };

  return (
    <header className="fixed top-2 sm:top-3 left-1/2 z-50 w-[min(1296px,calc(100%-16px))] sm:w-[min(1296px,calc(100%-32px))] -translate-x-1/2">
      <div
        className="relative flex h-16 items-center gap-4 lg:gap-6 rounded-[24px] sm:rounded-pill pl-5 pr-1.5 text-text-1 backdrop-blur-[16px] backdrop-saturate-[170%]"
        style={{
          background: "rgba(250, 248, 244, 0.88)",
          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(255, 255, 255, 0.25), 0 10px 30px rgba(31, 28, 23, 0.14)",
        }}
      >
        <Link
          href="/"
          onClick={() => {
            if (window.location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex shrink-0 items-center gap-2.5 text-inherit no-underline"
        >
          <Image
            src="/images/logo-avatar.webp"
            alt={MAIN_INFO.companyName}
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-full object-cover"
          />
          <span className="font-display text-[20px] font-bold leading-none uppercase tracking-[0.01em]">
            {MAIN_INFO.companyName}
          </span>
        </Link>

        <span
          aria-hidden="true"
          className="hidden sm:block h-7 w-px shrink-0 bg-text-1/15"
        />

        <div className="hidden sm:flex shrink-0 items-center gap-1">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="group grid h-9 w-9 place-items-center rounded-full text-text-1 transition-all duration-200 ease-mech hover:bg-white/80 hover:text-[#25D366] hover:shadow-[0_2px_10px_rgba(37,211,102,0.22)] active:scale-95"
          >
            <span
              aria-hidden="true"
              className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat transition-transform duration-200 ease-mech group-hover:scale-115 motion-reduce:group-hover:scale-100"
            />
          </a>
          <a
            href={CONTACTS.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="group grid h-9 w-9 place-items-center rounded-full text-text-1 transition-all duration-200 ease-mech hover:bg-white/80 hover:shadow-[0_2px_10px_rgba(214,36,159,0.22)] active:scale-95"
          >
            <span
              aria-hidden="true"
              className="relative inline-block h-[18px] w-[18px] transition-transform duration-200 ease-mech group-hover:scale-115 motion-reduce:group-hover:scale-100"
            >
              <span className="absolute inset-0 bg-text-1 mask-[url('/icons/instagram.svg')] mask-contain mask-center mask-no-repeat transition-opacity duration-200 ease-mech group-hover:opacity-0" />
              <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] mask-[url('/icons/instagram.svg')] mask-contain mask-center mask-no-repeat opacity-0 transition-opacity duration-200 ease-mech group-hover:opacity-100" />
            </span>
          </a>
        </div>

        <nav
          aria-label="Основное меню"
          className="hidden lg:flex ml-auto items-center gap-6"
        >
          {MENU.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              onClick={(e) => handleAnchorClick(e, item.link)}
              className="whitespace-nowrap border-b-2 border-transparent py-2 font-body text-[15px] font-medium leading-none text-text-1 transition-colors duration-150 ease-mech hover:border-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto lg:ml-2 flex items-center gap-2 sm:gap-3">
          <a
            href={CONTACTS.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grid sm:hidden h-10 w-10 place-items-center rounded-full text-text-1 transition-colors duration-150 ease-mech hover:bg-white/60 active:scale-95"
          >
            <span
              aria-hidden="true"
              className="inline-block h-[19px] w-[19px] bg-current mask-[url('/icons/instagram.svg')] mask-contain mask-center mask-no-repeat"
            />
          </a>

          <a
            href={phoneHref}
            aria-label={`Позвонить: ${CONTACTS.mobilePhone}`}
            title={CONTACTS.mobilePhone}
            className="hidden sm:grid h-10 w-10 place-items-center rounded-full text-text-1 transition-colors duration-150 ease-mech hover:bg-white/60"
          >
            <Phone size={18} strokeWidth={2} />
          </a>

          <Link
            href="/#contact"
            onClick={(e) => handleAnchorClick(e, "/#contact")}
            className="hidden sm:inline-flex h-11 items-center gap-3 whitespace-nowrap rounded-pill bg-accent pl-5 pr-[5px] font-display text-[14px] font-semibold uppercase leading-none tracking-[0.05em] text-on-accent transition-colors duration-150 ease-mech hover:bg-accent-hover active:translate-y-px"
          >
            Связаться
            <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-on-accent text-accent">
              <ArrowUpRight size={16} strokeWidth={2} />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            className="lg:hidden grid h-[48px] w-[48px] shrink-0 cursor-pointer place-items-center rounded-full bg-text-1 text-background transition-colors duration-150 ease-mech hover:bg-inverse-line"
          >
            {menuOpen ? (
              <X size={20} strokeWidth={2} />
            ) : (
              <Grip size={20} strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="lg:hidden mt-2 rounded-panel border border-border bg-background/95 p-4 backdrop-blur-[14px]"
          style={{ boxShadow: "var(--shadow-2)" }}
        >
          <nav aria-label="Мобильное меню" className="flex flex-col">
            {MENU.map((item) => (
              <Link
                key={item.link}
                href={item.link}
                onClick={(e) => {
                  handleAnchorClick(e, item.link);
                  setMenuOpen(false);
                }}
                className="border-b border-border py-3 font-display text-[18px] font-semibold uppercase tracking-[0.04em] text-text-1 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2 pt-2 border-t border-border">
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-control bg-accent px-4 font-display text-[14px] font-semibold uppercase tracking-[0.04em] text-on-accent"
            >
              <span
                aria-hidden="true"
                className="inline-block h-[18px] w-[18px] bg-current mask-[url('/icons/whatsapp.svg')] mask-contain mask-center mask-no-repeat"
              />
              WhatsApp
            </a>
            <a
              href={phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-control border-[1.5px] border-text-1 px-4 font-display text-[14px] font-semibold uppercase tracking-[0.04em] text-text-1"
            >
              <Phone size={18} strokeWidth={2} />
              Позвонить
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
