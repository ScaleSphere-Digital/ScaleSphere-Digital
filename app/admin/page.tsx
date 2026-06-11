import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { Newspaper, Users, Package, Briefcase, ArrowRight } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  const [newsCount, clientCount, portfolioCount] = await Promise.all([
    prisma.newsPost.count(),
    prisma.client.count(),
    prisma.portfolio.count(),
  ]);

  const cards = [
    { label: "News Posts", value: newsCount, icon: Newspaper, href: "/admin/news", color: "teal" },
    { label: "Clients", value: clientCount, icon: Users, href: "/admin/clients", color: "blue-grey" },
    { label: "Packages", value: 4, icon: Package, href: "/admin/pricing", color: "coral" },
    { label: "Portfolio Items", value: portfolioCount, icon: Briefcase, href: "/admin/portfolio", color: "teal" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-white font-black text-2xl md:text-3xl uppercase">Dashboard</h1>
        <p className="text-blue-grey mt-1">
          Welcome back, {session?.user?.name ?? "Admin"}.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="glass rounded-xl p-5 border border-transparent hover:border-teal/20 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color === "coral" ? "bg-coral/10" : card.color === "blue-grey" ? "bg-blue-grey/10" : "bg-teal/10"}`}>
                  <Icon size={20} className={card.color === "coral" ? "text-coral" : card.color === "blue-grey" ? "text-blue-grey" : "text-teal"} />
                </div>
                <ArrowRight size={16} className="text-blue-grey group-hover:text-teal transition-colors" />
              </div>
              <div className="text-white font-black text-3xl">{card.value}</div>
              <div className="text-blue-grey text-sm mt-1">{card.label}</div>
            </Link>
          );
        })}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: "Add News Post", desc: "Publish a new article or update", href: "/admin/news" },
          { title: "Add Client", desc: "Register a new client to the database", href: "/admin/clients" },
          { title: "Update Pricing", desc: "Edit package prices and features", href: "/admin/pricing" },
          { title: "Add Portfolio Item", desc: "Showcase a new case study", href: "/admin/portfolio" },
        ].map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="glass rounded-xl p-5 border border-transparent hover:border-teal/20 transition-all group flex items-center justify-between"
          >
            <div>
              <div className="text-white font-semibold text-sm">{item.title}</div>
              <div className="text-blue-grey text-xs mt-0.5">{item.desc}</div>
            </div>
            <ArrowRight size={16} className="text-blue-grey group-hover:text-teal transition-colors flex-shrink-0 ml-4" />
          </Link>
        ))}
      </div>
    </div>
  );
}
