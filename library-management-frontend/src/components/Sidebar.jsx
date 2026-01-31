// client/src/components/Sidebar.jsx
import {
  Book,
  Users,
  Repeat,
  DollarSign,
  BarChart,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";

const menuItems = [
  { name: "Books", icon: Book, path: "/books" },
  { name: "Members", icon: Users, path: "/members" },
  { name: "Circulation", icon: Repeat, path: "/circulation" },
  { name: "Fines", icon: DollarSign, path: "/fines" },
  { name: "Reports", icon: BarChart, path: "/reports" },
];

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 p-4 flex flex-col">
      <div className="text-indigo-600 font-bold text-2xl mb-10 px-4">
        LMS Admin
      </div>
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="flex items-center gap-3 p-3 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition"
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
