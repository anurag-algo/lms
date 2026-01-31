import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Repeat,
  Book,
  Users,
  FileText,
  LogOut,
  Library,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Circulation", icon: Repeat, path: "/dashboard/circulation" },
  { name: "Books", icon: Book, path: "/dashboard/books" },
  { name: "Members", icon: Users, path: "/dashboard/members" },
  { name: "Reports", icon: FileText, path: "/dashboard/reports" },
];

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full shadow-2xl z-20">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Library size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">LMS Admin</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/50"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon
                  size={20}
                  className={isActive ? "text-white" : "group-hover:text-white"}
                />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* LOGOUT BUTTON */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all font-semibold"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-64 min-h-screen">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="text-sm font-medium text-slate-500">
            System /{" "}
            <span className="text-slate-800 capitalize">
              {location.pathname.split("/").pop() || "Dashboard"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-800">Admin User</p>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">
                Online
              </p>
            </div>
            <div className="w-8 h-8 bg-slate-200 rounded-full border border-slate-300"></div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-4xl shadow-sm border border-slate-200 p-8 min-h-[calc(100vh-160px)]">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
