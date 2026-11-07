"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { useEffects } from "./Effects";
const links = [
  ["Work", "/artifacts"],
  ["Expertise", "/expertise"],
  ["Contact", "/contact"],
];
export default function Navbar() {
  const path = usePathname();
  const { reduced, toggle } = useEffects();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(scrollY > 60);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="glass nav" aria-label="Main navigation">
        <Link href="/" className="brand">
          <span className="brand-mark">
            t<span>.</span>
          </span>
          <span>
            Talha Durrani
            <span className="brand-sub">
              Design-minded. Engineering-driven.
            </span>
          </span>
        </Link>
        <div className="desktop-links">
          {links.map(([name, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {name}
              <span className="nav-dot" />
            </Link>
          ))}
        </div>
        <button
          className="effects-button"
          onClick={toggle}
          aria-pressed={reduced}
          title="Reduce effects"
        >
          {reduced ? "Effects off" : "Effects on"}
          <span className={reduced ? "" : "status-dot"} />
        </button>
        <Sheet>
          <SheetTrigger asChild>
            <button className="mobile-menu" aria-label="Open navigation">
              <Menu size={20} />
            </button>
          </SheetTrigger>
          <SheetContent className="mobile-sheet">
            <SheetTitle>Explore the studio</SheetTitle>
            <SheetDescription>
              Work, capabilities, and a conversation.
            </SheetDescription>
            {links.map(([name, href]) => (
              <SheetClose asChild key={href}>
                <Link href={href}>
                  {name}
                  <ArrowUpRight />
                </Link>
              </SheetClose>
            ))}
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
