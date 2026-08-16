import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle,
  Code2,
  GitBranch,
  Shield,
  Users,
  Zap,
} from "lucide-react";

const boardColumns = [
  {
    title: "To do",
    count: 4,
    items: ["Create onboarding flow", "Set sprint goals", "Review API errors"],
  },
  {
    title: "In progress",
    count: 3,
    items: ["Build auth screen", "Wire project dashboard", "QA signup flow"],
  },
  {
    title: "Done",
    count: 8,
    items: ["Setup workspace", "Invite team leads", "Add OTP verify"],
  },
];

const features = [
  {
    icon: CheckCircle,
    title: "Task Management",
    desc: "Create, assign, and track tasks with priorities and sprint status.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Keep leads and developers aligned with updates in one workspace.",
  },
  {
    icon: GitBranch,
    title: "Git Ready",
    desc: "Plan work around branches, commits, reviews, and release progress.",
  },
  {
    icon: Calendar,
    title: "Sprint Planning",
    desc: "Schedule standups, reviews, and planning sessions around delivery.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    desc: "See sprint movement, team velocity, and completion at a glance.",
  },
  {
    icon: Zap,
    title: "Automation",
    desc: "Reduce repeated status work with simple workflow actions.",
  },
];

const aboutCards = [
  {
    title: "Developer-first",
    desc: "Clean task flow for coding, reviews, and sprint movement.",
    icon: Code2,
  },
  {
    title: "Lead friendly",
    desc: "Assign work, review progress, and keep delivery visible.",
    icon: Users,
  },
  {
    title: "Secure access",
    desc: "Role-based access keeps every workspace secure.",
    icon: Shield,
  },
];

const roleCards = [
  {
    title: "Admin (Lead)",
    desc: "Manage sprints, assign tasks, track team progress, and schedule meetings.",
    icon: Users,
  },
  {
    title: "Developer",
    desc: "Focus on assigned work, link implementation progress, and update task status.",
    icon: Code2,
  },
];

export default function TaskoLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50 text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Code2 className="h-8 w-8 text-indigo-600" />
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-2xl font-bold text-transparent">
              Tasko
            </span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a
              className="text-slate-600 transition hover:text-indigo-600"
              href="#features"
            >
              Features
            </a>
            <a
              className="text-slate-600 transition hover:text-indigo-600"
              href="#teams"
            >
              For Teams
            </a>
            <a
              className="text-slate-600 transition hover:text-indigo-600"
              href="#about"
            >
              About
            </a>
            <Link
              className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              to="/login"
            >
              Join Tasko
            </Link>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-20 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            <Zap className="h-4 w-4" />
            Sprint planning for modern teams
          </div>
          <h1 className="mb-6 text-5xl font-bold leading-tight text-slate-950 md:text-6xl">
            Plan, track, and ship work.
            <span className="block bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Without losing team context.
            </span>
          </h1>
          <p className="mb-8 max-w-2xl text-xl leading-relaxed text-slate-600">
            Tasko gives leads and developers a shared sprint board, clear
            priorities, role-based access, and fast auth flows for project work.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-indigo-700 hover:shadow-xl"
              to="/login"
            >
              Get Started <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              className="rounded-xl border border-slate-200 bg-white px-8 py-4 text-center text-lg font-semibold text-slate-700 shadow-md transition hover:bg-slate-50"
              to="/login"
            >
              Login
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-500" />
              Admin and developer roles
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-500" />
              Invitation-only access
            </span>
          </div>
        </div>

        <div className="relative rotate-1 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 p-2 shadow-2xl transition duration-300 hover:rotate-0">
          <div className="rounded-xl bg-white p-5">
            <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-sm font-semibold text-indigo-700">
                  TASKO BOARD
                </p>
                <h2 className="mt-1 text-xl font-bold">Website sprint</h2>
              </div>
              <div className="rounded-md bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
                Active
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {boardColumns.map((column) => (
                <div className="rounded-lg bg-slate-100 p-3" key={column.title}>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-bold uppercase text-slate-600">
                      {column.title}
                    </p>
                    <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-500">
                      {column.count}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {column.items.map((item, index) => (
                      <div
                        className="rounded-md border border-slate-200 bg-white p-3 shadow-sm"
                        key={item}
                      >
                        <p className="text-sm font-semibold text-slate-800">
                          {item}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <span
                            className={`h-2 w-16 rounded-full ${
                              index === 0
                                ? "bg-blue-500"
                                : index === 1
                                  ? "bg-emerald-500"
                                  : "bg-amber-500"
                            }`}
                          />
                          <span className="h-7 w-7 rounded-full bg-slate-200 text-center text-xs font-bold leading-7 text-slate-600">
                            {item.charAt(0)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 -z-10 h-32 w-32 rounded-full bg-indigo-200 opacity-60 blur-3xl" />
          <div className="absolute -left-8 -top-8 -z-10 h-32 w-32 rounded-full bg-blue-200 opacity-60 blur-3xl" />
        </div>
      </section>

      <section className="bg-white py-20" id="about">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-bold">Why Tasko?</h2>
            <p className="text-xl text-slate-600">
              A simple project workspace for teams that need boards, roles,
              verification, and progress tracking without heavy setup.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {aboutCards.map((card) => (
              <div
                className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-blue-50 p-8"
                key={card.title}
              >
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-indigo-600">
                  <card.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{card.title}</h3>
                <p className="text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" id="features">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <h2 className="mb-4 text-4xl font-bold">Everything You Need</h2>
            <p className="text-xl text-slate-600">
              Useful tools for the daily project rhythm.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-md transition hover:shadow-lg"
                key={feature.title}
              >
                <feature.icon className="mb-4 h-10 w-10 text-indigo-600" />
                <h3 className="mb-2 text-lg font-bold">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20" id="teams">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <h2 className="mb-4 text-4xl font-bold">Built for the Roles</h2>
            <p className="text-xl text-slate-600">
              Simple workflows for leads and developers.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {roleCards.map((card) => (
              <div
                className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center"
                key={card.title}
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-600">
                  <card.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">{card.title}</h3>
                <p className="text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-blue-600 p-12 shadow-2xl">
            <h2 className="mb-4 text-4xl font-bold text-white">
              Ready to manage work clearly?
            </h2>
            <p className="mb-8 text-xl text-blue-100">
              Sign in to continue to your workspace.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                className="rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-600 shadow-lg transition hover:bg-slate-50"
                to="/login"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-blue-400" />
            <span className="text-xl font-bold text-white">Tasko</span>
          </div>
          <p className="text-sm">(c) 2026 Tasko. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
