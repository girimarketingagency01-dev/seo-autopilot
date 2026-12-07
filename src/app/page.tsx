
"use client";

import {
  LayoutDashboard,
  Globe,
  Search,
  FileText,
  Code2,
  Link2,
  TrendingUp,
  Settings,
  Bot,
  Plus,
  ArrowUpRight,
  Activity,
  CircleCheck,
  Clock3,
  ShieldCheck,
  Zap,
  Menu,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Websites", icon: Globe },
  { label: "SEO Audits", icon: Search },
  { label: "Keywords", icon: TrendingUp },
  { label: "AI Blog Writer", icon: FileText },
  { label: "Technical SEO", icon: Code2 },
  { label: "Backlinks", icon: Link2 },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Connected Websites", value: "0", note: "Add your first website", icon: Globe },
  { label: "Keywords Tracked", value: "0", note: "No keywords yet", icon: Search },
  { label: "Active Tasks", value: "0", note: "No active tasks", icon: Activity },
  { label: "SEO Issues", value: "0", note: "Awaiting first audit", icon: ShieldCheck },
];

export default function Dashboard() {
  return (
    <main className="h-screen overflow-hidden bg-[#080b12] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden h-screen w-64 shrink-0 overflow-y-auto border-r border-white/[0.07] bg-[#0c1019] p-5 lg:sticky lg:top-0 lg:flex lg:flex-col">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-black">
              <Bot size={24} />
            </div>
            <div>
              <h1 className="font-bold tracking-wide">SEO AUTOPILOT</h1>
              <p className="text-xs text-gray-500">AI Growth Platform</p>
            </div>
          </div>

          <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-600">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                    index === 0
                      ? "bg-emerald-400/10 text-emerald-400"
                      : "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.06] p-4">
            <Zap className="mb-3 text-emerald-400" size={22} />
            <p className="text-sm font-semibold">Autopilot Mode</p>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              Your AI agents will work across connected websites.
            </p>
            <span className="mt-3 inline-flex items-center gap-2 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Ready to configure
            </span>
          </div>
        </aside>

        <section className="flex h-screen min-w-0 flex-1 flex-col overflow-y-auto">
          <header className="sticky top-0 z-20 flex h-20 shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#080b12]/95 px-5 backdrop-blur-md md:px-9">
            <div className="flex items-center gap-3">
              <Menu className="text-gray-400 lg:hidden" />
              <div>
                <p className="text-xs text-gray-500">Workspace / Overview</p>
                <h2 className="mt-1 text-lg font-semibold">Dashboard</h2>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full border border-white/10 px-3 py-2 text-xs text-gray-400 sm:block">
                Multi-Website Workspace
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/15 text-sm font-bold text-emerald-400">
                S
              </div>
            </div>
          </header>

          <div className="mx-auto w-full max-w-[1500px] space-y-8 p-5 md:p-9">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-medium text-emerald-400">
                    AI WORKSPACE
                  </span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Grow your rankings.
                  <br />
                  <span className="text-emerald-400">Automate your SEO.</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
                  Manage multiple websites, discover opportunities and
                  automate your SEO operations from one intelligent platform.
                </p>
              </div>

              <button className="flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-300">
                <Plus size={18} />
                Connect Website
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.07] bg-[#101621] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">{stat.label}</p>
                      <Icon size={19} className="text-emerald-400" />
                    </div>
                    <h3 className="mt-5 text-3xl font-bold">{stat.value}</h3>
                    <p className="mt-2 text-xs text-gray-500">{stat.note}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-5 xl:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.07] bg-[#101621] p-6 xl:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">SEO Performance</h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Ranking and organic traffic overview
                    </p>
                  </div>
                  <TrendingUp className="text-emerald-400" />
                </div>
                <div className="flex min-h-64 flex-col items-center justify-center text-center">
                  <div className="mb-4 rounded-2xl bg-white/[0.04] p-4">
                    <Activity size={30} className="text-gray-500" />
                  </div>
                  <p className="text-sm font-medium text-gray-300">
                    No performance data yet
                  </p>
                  <p className="mt-2 max-w-sm text-xs leading-5 text-gray-500">
                    Connect Google Search Console to see clicks, impressions,
                    CTR and average search position.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#101621] p-6">
                <h3 className="font-semibold">AI Agent Activity</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Your automation activity
                </p>
                <div className="mt-8 flex min-h-48 flex-col items-center justify-center text-center">
                  <Bot size={32} className="mb-4 text-emerald-400" />
                  <p className="text-sm font-medium text-gray-300">
                    Agents are not configured
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    Connect your first website to get started.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#101621] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Connected Websites</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Manage all your SEO projects
                  </p>
                </div>
                <Globe className="text-emerald-400" />
              </div>

              <div className="mt-6 flex min-h-36 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 text-center">
                <Globe size={28} className="mb-3 text-gray-600" />
                <p className="text-sm text-gray-300">No websites connected</p>
                <p className="mt-2 text-xs text-gray-500">
                  Your connected websites will appear here.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-5 text-xs text-gray-600 sm:flex-row">
              <p>SEO Autopilot · Multi-Website AI Platform</p>
              <p className="flex items-center gap-2">
                <CircleCheck size={14} className="text-emerald-400" />
                Dashboard interface loaded
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
