import React from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../api/axiosInstance";
import {
  BookOpen,
  Users,
  ArrowUpRight,
  Clock,
  AlertCircle,
} from "lucide-react";

export default function DashboardHome() {
  // 1. Fetch data from multiple services to show totals
  const { data: books } = useQuery({
    queryKey: ["books"],
    queryFn: () => api.get("/books").then((res) => res.data),
  });
  const { data: members } = useQuery({
    queryKey: ["members"],
    queryFn: () => api.get("/members").then((res) => res.data),
  });
  const { data: transactions } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => api.get("/circulation").then((res) => res.data),
  });

  const activeLoans =
    transactions?.filter((t) => t.status === "ISSUED").length || 0;

  const stats = [
    {
      title: "Total Books",
      value: books?.length || 0,
      icon: <BookOpen className="text-blue-600" />,
      color: "blue",
    },
    {
      title: "Registered Members",
      value: members?.length || 0,
      icon: <Users className="text-purple-600" />,
      color: "purple",
    },
    {
      title: "Active Loans",
      value: activeLoans,
      icon: <ArrowUpRight className="text-green-600" />,
      color: "green",
    },
    {
      title: "Overdue Items",
      value: "Check Reports",
      icon: <AlertCircle className="text-red-600" />,
      color: "red",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Library Overview</h1>
        <p className="text-slate-500">
          Welcome back! Here is what's happening in your library today.
        </p>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className={`p-3 bg-${stat.color}-50 w-fit rounded-2xl mb-4`}>
              {stat.icon}
            </div>
            <div className="text-slate-400 text-sm font-medium">
              {stat.title}
            </div>
            <div className="text-2xl font-bold text-slate-800 mt-1">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* RECENT ACTIVITY PREVIEW */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Clock size={20} className="text-slate-400" /> Recent Circulation
          </h3>
          <div className="space-y-4">
            {transactions?.slice(0, 5).map((t) => (
              <div
                key={t.transactionId}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      t.status === "ISSUED" ? "bg-amber-400" : "bg-green-400"
                    }`}
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Book #{t.bookId} issued to Member #{t.memberId}
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  {new Date(t.issueDate).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="bg-indigo-900 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">Generate System Report</h3>
            <p className="text-indigo-200 text-sm leading-relaxed">
              Need a physical copy of your inventory or daily transactions? Head
              to the reports section to generate a signed PDF.
            </p>
          </div>
          <button className="mt-8 bg-white text-indigo-900 font-bold py-3 rounded-2xl hover:bg-indigo-50 transition-colors w-fit px-8">
            Go to Reports
          </button>
        </div>
      </div>
    </div>
  );
}
