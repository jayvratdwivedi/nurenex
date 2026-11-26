"use client";

import * as React from "react";
import { Menu, X, ChevronDown, Link2, Mail, Phone, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/solutions", label: "Solutions" },
  { href: "/technologies", label: "Technologies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const servicesDropdown = [
  { href: "/services/web-development", label: "Web Development" },
  { href: "/services/enterprise-software", label: "Enterprise Software" },
  { href: "/services/mobile-development", label: "Mobile Development" },
  { href: "/services/ai-ml", label: "AI & Machine Learning" },
  { href: "/services/bot-development", label: "Bot Development" },
  { href: "/services/software-consulting", label: "Software Consulting" },
];

export function Nav() {
  const [open, setOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-background/95 backdrop-blur supports-[backdrop-blur]:bg-background/80">
      <div className="relative">
        <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-foreground">Nurenex</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() => link.hasDropdown && setDropdownOpen(true)}
                onMouseLeave={() => link.hasDropdown && setDropdownOpen(false)}
              >
                <a
                  href={link.href}
                  className={cn(
                    "inline-flex items-center gap-1 block py-2 px-1 rounded-md transition-colors text-foreground/85 hover:text-foreground",
                    link.hasDropdown ? "pr-6" : "px-0"
                  )}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown
                      className="ml-1.5 w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                    />
                  )}
                </a>
                {link.hasDropdown && dropdownOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 rounded-lg border border-[var(--border)] bg-card shadow-lg p-3 z-20 text-sm font-medium">
                    {servicesDropdown.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block px-3 py-1.5 rounded-md text-foreground/85 hover:bg-accent hover:text-accent-foreground"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="ml-4 flex items-center gap-3">
              <ThemeToggle />
              <a
                href="/contact"
                className="rounded-pill border border-primary bg-primary text-primary-foreground px-4 py-1.5 text-sm font-medium transition-colors hover:bg-primary/90"
              >
                Let's Talk
              </a>
            </div>
          </div>

          <button
            className="md:hidden inline-flex items-center rounded-md p-2 text-foreground hover:bg-accent"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-[var(--border)] bg-background">
            <div className="px-6 py-4 space-y-2">
              {navLinks.map((link) => (
                <div key={link.label} className="relative" onClick={() => setOpen(false)}>
                  <a
                    href={link.href}
                    className="block py-3 px-2 rounded-md text-sm font-medium text-foreground/85 hover:text-foreground hover:bg-accent"
                  >
                    {link.label}
                  </a>
                  {link.hasDropdown && (
                    <div className="border-t border-[var(--border)] mt-2 pt-2 space-y-1">
                      {servicesDropdown.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          className="block py-2 px-2 rounded-md text-sm text-foreground/85 hover:text-foreground hover:bg-accent"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="border-t border-[var(--border)] pt-4 mt-4 space-y-3">
                <ThemeToggle />
                <a
                  href="/contact"
                  className="block py-3 px-2 rounded-md text-sm font-medium text-primary-foreground bg-primary text-center hover:bg-primary/90"
                >
                  Let's Talk
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
