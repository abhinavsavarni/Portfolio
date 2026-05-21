
"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);
  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <nav
  className={`
    fixed top-0 left-0 w-full
    z-[1000]

    transition-all duration-500

    ${
      scrolled
        ? "border-b border-white/10 bg-[#0f172ab3] backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
        : "bg-transparent"
    }
  `}
>

        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

          {/* LEFT NAV LINKS */}
          <div className="flex items-center gap-8 text-sm font-medium">

            <a
              href="#"
              className="transition hover:text-blue-400"
            >
              Home
            </a>

            <a
              href="#"
              className="transition hover:text-blue-400"
            >
              Projects
            </a>

            <a
              href="#"
              className="transition hover:text-blue-400"
            >
              Contact
            </a>

            <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 transition hover:border-blue-400 hover:bg-blue-500/10">
              Resume
            </button>
          </div>

          {/* SOCIALS */}
          <div className="flex items-center gap-5 text-sm text-white/70">

            <a
              href="#"
              className="transition hover:text-blue-400"
            >
              GitHub
            </a>

            <a
              href="#"
              className="transition hover:text-blue-400"
            >
              LinkedIn
            </a>

          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative flex min-h-screen items-center px-8">

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="flex flex-col justify-center">

            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-blue-400">
              PORTFOLIO
            </p>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Hi, I&apos;m Abhinav
            </h1>

            <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/70">

              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                Fullstack Developer
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                DSA Enthusiast
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                Aspiring SWE
              </span>

            </div>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">
              I build modern fullstack applications, solve
              algorithmic problems, and explore AI-driven
              technologies while constantly refining my
              engineering skills.
            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-5">

              <button className="rounded-xl bg-blue-500 px-6 py-3 font-medium text-white transition hover:bg-blue-400">
                View Projects
              </button>

              <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium transition hover:border-blue-400 hover:bg-blue-500/10">
                Contact Me
              </button>

            </div>

            {/* VIDEO PLACEHOLDER */}
            <div className="mt-16 w-[280px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2">

              <div className="flex aspect-video items-center justify-center rounded-xl bg-black/30 text-sm text-white/40">
                Video Placeholder
              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex items-center justify-center">

            {/* PROJECT CARD 1 */}
            <div className="float-card-1 absolute left-10 top-16 w-[260px] rounded-3xl border border-white/10 bg-[#1e293b]/70 p-6 backdrop-blur-xl">

              <p className="text-sm text-blue-400">
                FEATURED PROJECT
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                AI Resume Analyzer
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/60">
                Intelligent resume insights using NLP and
                machine learning pipelines.
              </p>

            </div>

            {/* PROJECT CARD 2 */}
            <div className="float-card-2 absolute right-10 bottom-20 w-[240px] rounded-3xl border border-white/10 bg-[#1e293b]/70 p-6 backdrop-blur-xl">

              <p className="text-sm text-emerald-400">
                FULLSTACK
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                DevConnect
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/60">
                Social platform for developers with realtime
                interactions and authentication.
              </p>

            </div>

            {/* CENTER GLOW */}
            <div className="h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl" />

          </div>

        </div>
      </section>

    </main>
  );
}