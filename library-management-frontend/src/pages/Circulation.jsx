import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axiosInstance";
import {
  RefreshCw,
  ArrowLeftRight,
  User,
  Book as BookIcon,
  CheckCircle,
  Calendar,
  Search,
} from "lucide-react";

export default function Circulation() {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ memberId: "", bookId: "" });

  // 1. Fetch Members & Books for lookups and dropdowns
  const { data: members } = useQuery({
    queryKey: ["members"],
    queryFn: () => api.get("/members").then((res) => res.data),
  });

  const { data: books } = useQuery({
    queryKey: ["books"],
    queryFn: () => api.get("/books").then((res) => res.data),
  });

  // 2. Fetch Active Transactions
  const { data: transactions, isLoading } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => api.get("/circulation").then((res) => res.data),
  });

  // Helper function to get Name from ID
  const getMemberName = (id) =>
    members?.find((m) => m.memberId === id)?.name || `Member #${id}`;
  const getBookTitle = (id) =>
    books?.find((b) => b.bookId === id)?.title || `Book #${id}`;

  // Mutations
  const issueMutation = useMutation({
    mutationFn: (data) => api.post("/circulation/issue", data),
    onSuccess: () => {
      queryClient.invalidateQueries(["transactions", "books"]);
      setFormData({ memberId: "", bookId: "" });
      alert("Book Issued Successfully!");
    },
  });

  const returnMutation = useMutation({
    mutationFn: (id) => api.post(`/circulation/return/${id}`),
    onSuccess: () => queryClient.invalidateQueries(["transactions", "books"]),
  });

  const handleIssue = (e) => {
    e.preventDefault();
    if (!formData.memberId || !formData.bookId)
      return alert("Select both member and book");
    issueMutation.mutate({
      memberId: parseInt(formData.memberId),
      bookId: parseInt(formData.bookId),
    });
  };

  if (isLoading)
    return (
      <div className="p-10 text-center text-indigo-600 font-bold">
        Loading Circulation Data...
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* ISSUE FORM SECTION */}
      <div className="bg-white p-8 rounded-4xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
          <ArrowLeftRight className="text-indigo-600" size={24} /> Quick Issue
        </h2>

        <form
          onSubmit={handleIssue}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600 ml-1">
              Select Member
            </label>
            <div className="relative">
              <User
                className="absolute left-4 top-3.5 text-slate-400"
                size={18}
              />
              <select
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
                value={formData.memberId}
                onChange={(e) =>
                  setFormData({ ...formData, memberId: e.target.value })
                }
              >
                <option value="">Choose Member...</option>
                {members?.map((m) => (
                  <option key={m.memberId} value={m.memberId}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600 ml-1">
              Select Book
            </label>
            <div className="relative">
              <BookIcon
                className="absolute left-4 top-3.5 text-slate-400"
                size={18}
              />
              <select
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
                value={formData.bookId}
                onChange={(e) =>
                  setFormData({ ...formData, bookId: e.target.value })
                }
              >
                <option value="">Choose Book...</option>
                {books
                  ?.filter((b) => b.available > 0)
                  .map((b) => (
                    <option key={b.bookId} value={b.bookId}>
                      {b.title}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="flex items-end">
            <button
              disabled={issueMutation.isPending}
              className="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all disabled:bg-slate-300"
            >
              {issueMutation.isPending ? "Issuing..." : "Confirm Issue"}
            </button>
          </div>
        </form>
      </div>

      {/* TRANSACTIONS TABLE SECTION */}
      <div className="bg-white rounded-4xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <h3 className="font-bold text-slate-800">Active Transactions</h3>
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
            {transactions?.filter((t) => t.status === "ISSUED").length || 0}{" "}
            Outstanding
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-50">
                <th className="p-5">Member Name</th>
                <th className="p-5">Book Title</th>
                <th className="p-5 text-center">Due Date</th>
                <th className="p-5 text-center">Status</th>
                <th className="p-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {transactions?.map((t) => (
                <tr
                  key={t.transactionId}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="p-5">
                    <div className="font-bold text-slate-700">
                      {getMemberName(t.memberId)}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      ID: {t.memberId}
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="font-medium text-slate-600">
                      {getBookTitle(t.bookId)}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      ID: {t.bookId}
                    </div>
                  </td>
                  <td className="p-5 text-center">
                    <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
                      <Calendar size={14} />
                      {new Date(t.dueDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-5 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        t.status === "ISSUED"
                          ? "bg-amber-100 text-amber-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="p-5 text-center">
                    {t.status === "ISSUED" && (
                      <button
                        onClick={() => returnMutation.mutate(t.transactionId)}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        title="Mark as Returned"
                      >
                        <CheckCircle size={20} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
