import * as Lucide from "lucide-react";
import { cn } from "@/lib/utils";

const Github = Lucide.Github;
const Linkedin = Lucide.Linkedin;
const Twitter = Lucide.Twitter;
const Mail = Lucide.Mail;
const ChevronRight = Lucide.ChevronRight;

const navGroups = [
  {
    title: "Services",
    items: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Enterprise Software", href: "/services/enterprise-software" },
      { label: "Mobile Development", href: "/services/mobile-development" },
      { label: "AI & Machine Learning", href: "/services/ai-ml" },
      { label: "Bot Development", href: "/services/bot-development" },
      { label: "Software Consulting", href: "/services/software-consulting" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Technologies", href: "/technologies" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms and Conditions", href: "#" },
    ],
  },
];

const socials = [
  { icon: <Github className="w-5 h-5" />, href: "#" },
  { icon: <Linkedin className="w-5 h-5" />, href: "#" },
  { icon: <Twitter className="w-5 h-5" />, href: "#" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="px-6 pt-16 md:pt-24 md:flex md:items-start md:justify-between gap-12">
          <div className="space-y-6 md:w-1/3">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-foreground">
                Nurenex
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              We build digital products, software systems, and automated
              solutions that help businesses move forward.
            </p>
            <div className="flex items-center gap-4">
              {socials.map(({ icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Social"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:max-w-[36rem]">
            {navGroups.map((group) => (
              <div key={group.title} className="space-y-4">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  {group.title}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className={cn(
                          "text-sm text-foreground/85 transition-colors",
                          "hover:text-foreground"
                        )}
                      >
                        {item.label} <ChevronRight className="w-3.5 h-3.5 ml-1 text-muted-foreground" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:w-1/3 space-y-6 mt-8 md:mt-0">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
              Get in touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-muted-foreground shrink-0" />
                <p className="text-sm text-foreground/85">
                  hello<span className="text-muted-foreground">@</span>nurenex.com
                </p>
              </li>
            </ul>
            <p className="text-xs text-muted-foreground">
              Placeholder contact details — configure before launch.
            </p>
          </div>
        </div>

        <div className="mt-16 px-6 pt-8 md:pt-16 border-t border-[var(--border)]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {year} Nurenex. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms and Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
