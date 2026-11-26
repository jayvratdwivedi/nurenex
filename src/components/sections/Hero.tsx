"use client";

import * as React from "react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative px-6 mx-auto max-w-7xl">
        <div className="hero-inner min-h-[calc(100svh-var(--navbar-height))] flex flex-col items-center justify-center gap-6 pb-6 pt-6 md:pt-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
            <div className="space-y-4 max-w-lg text-center md:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e3e8ee] bg-white px-3 py-1 text-xs font-semibold text-foreground shadow-sm dark:bg-[#0d253d] dark:border-[#e3e8ee]/30">
                Engineering digital solutions
              </span>
              <h1 className="text-5xl font-light tracking-tight text-balance leading-[1.05] text-foreground md:text-7xl lg:text-8xl">
                Engineering Digital Solutions That Move Businesses Forward.
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto md:mx-0">
                From powerful web platforms and enterprise software to mobile
                applications, AI-driven solutions, and intelligent automation,
                Nurenex builds technology that helps businesses move forward.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg border border-transparent bg-primary text-primary-foreground px-8 py-3 text-sm font-medium transition-colors hover:bg-primary/90"
                >
                  Start a Project
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-background text-foreground px-8 py-3 text-sm font-medium transition-colors hover:bg-accent"
                >
                  Explore Our Services
                </a>
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="relative hidden md:block h-[560px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#f5e9d4] via-[#f6f9fc] to-[#ffffff] opacity-60" />
                <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-indigo-500/20 blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/15 blur-[140px] mix-blend-screen" />
                <div className="relative h-full w-full p-8 md:p-16">
                  <div className="grid grid-cols-2 gap-6 h-full">
                    <div className="col-span-2 md:col-span-1 relative bg-white border border-[#e3e8ee] rounded-xl shadow-sm overflow-hidden">
                      <div className="absolute inset-0 bg-[#0d253d]/5" />
                      <div className="relative p-6 h-full flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          <div className="w-2 h-2 rounded-full bg-green-400" />
                          <span>API Gateway • us-east-1</span>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="h-1 w-3/4 bg-[#e3e8ee] rounded" />
                          <div className="h-1 w-1/2 bg-[#e3e8ee] rounded" />
                          <div className="h-1 w-5/6 bg-[#e3e8ee] rounded" />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-10 rounded bg-[#e3e8ee]" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="col-span-2 md:col-span-1 relative bg-[#0d253d] border border-[#e3e8ee]/30 rounded-xl shadow-sm overflow-hidden">
                      <div className="absolute inset-0 bg-white/5" />
                      <div className="relative p-6 h-full flex flex-col gap-4 text-white">
                        <div className="flex items-center gap-2 text-xs font-medium text-indigo-200 uppercase tracking-wider">
                          <div className="w-2 h-2 rounded-full bg-indigo-400" />
                          <span>Worker Queue • processing</span>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="h-1 w-4/5 bg-white/10 rounded" />
                          <div className="h-1 w-3/5 bg-white/10 rounded" />
                          <div className="h-1 w-9/10 bg-white/10 rounded" />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-10 rounded bg-white/10" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
