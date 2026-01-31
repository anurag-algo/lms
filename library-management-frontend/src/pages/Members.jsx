import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axiosInstance";
import { UserPlus, Users, Mail, Phone, Search, X, Edit2 } from "lucide-react";

export default function Members() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });

  // 1. Fetch Members via Gateway (Port 4000 -> Proxy to 4002)
  const { data: members, isLoading } = useQuery({
    queryKey: ["members"],
    queryFn: () => api.get("/members").then((res) => res.data),
  });

  // 2. Mutation: Add New Member
  const addMemberMutation = useMutation({
    mutationFn: (newMember) => api.post("/members", newMember),
    onSuccess: () => {
      queryClient.invalidateQueries(["members"]);
      setIsModalOpen(false);
      setFormData({ name: "", phone: "", email: "" });
      alert("Member Registered Successfully!");
    },
    onError: (err) =>
      alert(err.response?.data?.message || "Registration failed"),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addMemberMutation.mutate(formData);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Users className="text-blue-600" /> Member Directory
          </h1>
          <p className="text-slate-500">
            Manage library memberships and contact details.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all font-semibold"
        >
          <UserPlus size={20} /> Register Member
        </button>
      </div>

      {/* Member Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full text-center py-10 text-slate-400">
            Loading members...
          </div>
        ) : (
          members?.map((member) => (
            <div
              key={member.memberId}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4">
                <span
                  className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                    member.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {member.status}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    #{member.memberId} {member.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Joined: {new Date(member.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-slate-400" /> {member.email}
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-slate-400" /> {member.phone}
                </div>
              </div>

              <button className="mt-4 w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center justify-center gap-2">
                <Edit2 size={14} /> Edit Profile
              </button>
            </div>
          ))
        )}
      </div>

      {/* Registration Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800">
                Register New Member
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  required
                  className="w-full p-2.5 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  className="w-full p-2.5 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  required
                  className="w-full p-2.5 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
              <button
                disabled={addMemberMutation.isPending}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 disabled:bg-slate-300 mt-2 shadow-lg shadow-blue-100"
              >
                {addMemberMutation.isPending
                  ? "Registering..."
                  : "Complete Registration"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
