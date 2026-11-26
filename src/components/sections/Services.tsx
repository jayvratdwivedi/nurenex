"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Custom websites, SaaS platforms, web applications, e-commerce, and full-stack systems built for performance and scale.",
    href: "/services/web-development",
    capabilities: ["Custom websites", "SaaS platforms", "APIs", "Full-stack apps"],
    accent: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  },
  {
    id: "enterprise-software",
    title: "Enterprise Software",
    description:
      "ERP, CRM, and business management systems that unify operations and scale with your organization.",
    href: "/services/enterprise-software",
    capabilities: ["ERP solutions", "CRM development", "Business process automation"],
    accent: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  },
  {
    id: "mobile-development",
    title: "Mobile Applications",
    description:
      "iOS, Android, and cross-platform mobile apps with native performance and clean user experiences.",
    href: "/services/mobile-development",
    capabilities: ["iOS", "Android", "Cross-platform", "Enterprise mobile"],
    accent: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "AI-powered applications, intelligent automation, chatbots, and data analytics built into your software.",
    href: "/services/ai-ml",
    capabilities: ["AI applications", "ML solutions", "Chatbots", "Data analytics"],
    accent: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  },
  {
    id: "bot-development",
    title: "Bot Development",
    description:
      "Telegram, Discord, and custom automation bots that manage communities, moderate, and deliver alerts.",
    href: "/services/bot-development",
    capabilities: ["Telegram bots", "Discord bots", "Automation bots", "API integrations"],
    accent: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  },
  {
    id: "software-consulting",
    title: "Software Consulting",
    description:
      "Architecture consulting, legacy modernization, third-party integrations, and ongoing maintenance.",
    href: "/services/software-consulting",
    capabilities: ["Architecture", "Modernization", "Integrations", "Maintenance"],
    accent: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  },
];

export function Services() {
  return (
    <section className="px-6 py-20 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
            Everything you need to build, scale, and innovate.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Organized into focused categories so you can find the right
            capability for your project — without the catalogue feel.
          </p>
        </div>

        <Card className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-card">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-light tracking-tight">
                  {services[0].title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {services[0].description}
                </CardDescription>
              </CardHeader>
              <div className="flex flex-wrap gap-2 mt-6">
                {services[0].capabilities.map((cap) => (
                  <span
                    key={cap}
                    className={`px-3 py-1.5 rounded-full border text-xs font-medium ${services[0].accent}`}
                  >
                    {cap}
                  </span>
                ))}
              </div>
              <a
                href={services[0].href}
                className="mt-8 inline-flex items-center gap-2 rounded-lg border border-primary bg-primary text-primary-foreground px-6 py-2 text-sm font-medium transition-colors hover:bg-primary/90"
              >
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="bg-[#0d253d] relative">
              <div className="absolute inset-0 bg-indigo-500/10" />
              <div className="relative p-8 h-full grid grid-cols-2 gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="rounded bg-white/5 border border-white/10" />
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {services.slice(1).map((service) => (
            <Card
              key={service.id}
              className="p-6 rounded-xl border border-[var(--border)] bg-card hover:border-primary/50 transition-colors"
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-xl font-medium">{service.title}</CardTitle>
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className={`px-3 py-1.5 rounded-full border text-xs font-medium ${service.accent}`}
                  >
                    {cap}
                  </span>
                ))}
              </div>
              <a
                href={service.href}
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline transition-colors"
              >
                Learn more <span className="text-xs">→</span>
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
