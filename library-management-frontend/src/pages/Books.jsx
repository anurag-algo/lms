import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axiosInstance";
import {
  Plus,
  Search,
  BookOpen,
  Trash2,
  Edit3,
  X,
  Library,
} from "lucide-react";

export default function Books() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    quantity: "",
    shelfLocation: "",
  });

  // 1. Fetch Books via Gateway (Proxy to port 4003)
  const { data: books, isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: () => api.get("/books").then((res) => res.data),
  });

  // 2. Mutation: Add New Book (POST /)
  const addMutation = useMutation({
    mutationFn: (newBook) => api.post("/books", newBook),
    onSuccess: () => {
      queryClient.invalidateQueries(["books"]);
      setIsModalOpen(false);
      setFormData({
        title: "",
        author: "",
        category: "",
        quantity: "",
        shelfLocation: "",
      });
      alert("Book Added to Library!");
    },
    onError: (err) => alert(err.response?.data?.message || "Error adding book"),
  });

  // 3. Mutation: Delete Book (DELETE /:id)
  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/books/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["books"]);
      alert("Book Deleted");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // quantity ko number mein convert karna zaruri hai
    addMutation.mutate({ ...formData, quantity: parseInt(formData.quantity) });
  };

  if (isLoading)
    return (
      <div className="p-10 text-center animate-pulse text-indigo-600 font-bold">
        Loading Inventory...
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Library className="text-indigo-600" /> Book Inventory
          </h1>
          <p className="text-slate-500 mt-1">
            Manage titles, authors, and real-time stock availability.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 transition-all font-semibold"
        >
          <Plus size={20} /> Add New Book
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-sm font-medium">Total Titles</div>
          <div className="text-2xl font-bold text-slate-800">
            {books?.length || 0}
          </div>
        </div>
        {/* Aap aur stats yahan add kar sakte hain */}
      </div>

      {/* Books Table Wrapper */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Book Details
                </th>
                <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Category
                </th>
                <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Location
                </th>
                <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Stock Status
                </th>
                <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {books?.map((book) => (
                <tr
                  key={book.bookId}
                  className="hover:bg-indigo-50/30 transition-colors"
                >
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white border border-slate-100 text-indigo-600 rounded-2xl shadow-sm">
                        <BookOpen size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-slate-700">
                          {book.title}
                        </div>
                        <div className="text-sm text-slate-500 font-medium">
                          by {book.author}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-bold">
                      {book.category}
                    </span>
                  </td>
                  <td className="p-5 text-sm text-slate-500 font-mono italic">
                    {book.shelfLocation || "N/A"}
                  </td>
                  <td className="p-5">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400">
                        <span>AVAILABLE</span>
                        <span>
                          {book.available}/{book.quantity}
                        </span>
                      </div>
                      <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            book.available > 0 ? "bg-green-500" : "bg-red-500"
                          }`}
                          style={{
                            width: `${(book.available / book.quantity) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                        <Edit3 size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm("Permanent delete this book?"))
                            deleteMutation.mutate(book.bookId);
                        }}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Book Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-xl rounded-4xl shadow-2xl animate-in zoom-in duration-150">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">
                New Inventory Entry
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-400"
              >
                <X />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-sm font-bold text-slate-600 mb-2 block ml-1">
                    Title
                  </label>
                  <input
                    required
                    className="w-full p-3.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-2 block ml-1">
                    Author
                  </label>
                  <input
                    required
                    className="w-full p-3.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500"
                    value={formData.author}
                    onChange={(e) =>
                      setFormData({ ...formData, author: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-2 block ml-1">
                    Category
                  </label>
                  <input
                    required
                    className="w-full p-3.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-2 block ml-1">
                    Total Quantity
                  </label>
                  <input
                    required
                    type="number"
                    className="w-full p-3.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500"
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData({ ...formData, quantity: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-2 block ml-1">
                    Shelf Location
                  </label>
                  <input
                    placeholder="e.g. A-12"
                    className="w-full p-3.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500"
                    value={formData.shelfLocation}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        shelfLocation: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <button
                disabled={addMutation.isPending}
                className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all mt-4"
              >
                {addMutation.isPending ? "Processing..." : "Save to Catalog"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
