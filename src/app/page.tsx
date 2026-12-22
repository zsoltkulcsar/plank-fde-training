import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  Mail,
  Settings,
  FileText,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

function Workflow() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-[5/4] w-full max-w-[500px] rounded-[36px] bg-[#e1f4ec] bg-[radial-gradient(#a8d7c6_1px,transparent_1px)] bg-size-[16px_16px]"
    >
      <svg
        viewBox="0 0 500 400"
        className="absolute inset-0 w-full"
        fill="none"
        stroke="#42967b"
        strokeWidth="3"
      >
        <path d="M92 104h33q25 0 25 25v46q0 25 25 25h215M92 296h33q25 0 25-25v-46q0-25 25-25" />
        <circle cx="150" cy="200" r="6" fill="white" />
      </svg>
      {[Mail, FileText, Bot, Check].map((Icon, i) => (
        <div
          key={i}
          className={
            "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28%] shadow-lg " +
            [
              "left-[18%] top-[26%] w-[18%] bg-white text-teal-800",
              "left-[18%] top-[74%] w-[18%] bg-white text-teal-800",
              "left-1/2 top-1/2 w-[28%] bg-teal-950 text-white ring-8 ring-teal-900/10",
              "left-[82%] top-1/2 w-[18%] bg-lime-300 text-teal-950",
            ][i]
          }
          style={{ aspectRatio: 1 }}
        >
          <Icon className="size-1/2" strokeWidth={1.8} />
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7">
        <span className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Bot className="size-9 rounded-xl bg-teal-950 p-1.5 text-lime-300" />
          WorkBot
        </span>
        <Link
          href="/settings"
          className="flex items-center gap-2 text-sm font-medium hover:underline"
        >
          <Settings size={16} />
          Settings
        </Link>
      </header>
      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-12 md:grid-cols-2 md:pb-24">
        <div>
          <h1 className="text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.04] font-semibold tracking-[-0.06em] text-teal-950">
            From request
            <br />
            to <span className="text-teal-700">done.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
            WorkBot turns incoming requests into workflows that route tasks,
            collect approvals, and keep your team updated.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/settings"
              className={buttonVariants({
                className: "h-11 bg-teal-950 px-4 text-white hover:bg-teal-800",
              })}
            >
              Open settings <ArrowRight />
            </Link>
            <a
              href="/api/health"
              className={buttonVariants({
                variant: "outline",
                className: "h-11 px-4",
              })}
            >
              <Activity />
              Health check
            </a>
          </div>
        </div>
        <Workflow />
      </main>
    </>
  );
}
