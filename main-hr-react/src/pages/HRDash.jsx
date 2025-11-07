import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, CalendarCheck, UserPlus, DollarSign, TrendingUp, CheckSquare,
  FileText, GitMerge, Gavel, Handshake, Shield, Package, Globe, LineChart, Bell, Bot,
  ChevronDown, User, Settings, HelpCircle, Lock, ClipboardList, CreditCard, AlertTriangle,
  Star, Hourglass, Building2, Search, Gauge, Archive, Languages, FileSliders, LogOut
} from "lucide-react";

import {
  Chart,
  BarController, BarElement, CategoryScale, LinearScale,
  LineController, LineElement, PointElement,
  DoughnutController, ArcElement,
  Tooltip, Legend
} from "chart.js";

Chart.register(
  BarController, BarElement, CategoryScale, LinearScale,
  LineController, LineElement, PointElement,
  DoughnutController, ArcElement, Tooltip, Legend
);

export default function HRDash() {
  const navigate = useNavigate();

  // ---------- Auth guard ----------
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first ❌");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // ---------- UI state ----------
  const [profileOpen, setProfileOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [avatarModal, setAvatarModal] = useState(false);
  const [username, setUsername] = useState("Loading...");

  // ---------- Fetch user ----------
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    (async () => {
      try {
        const res = await fetch("http://localhost:4000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok && data?.name) setUsername(data.name);
        else setUsername("Demo Admin");
      } catch {
        setUsername("Demo Admin");
      }
    })();
  }, []);

  // ---------- Charts ----------
  const deptRef = useRef(null);
  const trendRef = useRef(null);
  const leaveRef = useRef(null);
  const chartInstances = useRef([]);

  useEffect(() => {
    // Clean up on rerender/unmount
    chartInstances.current.forEach(c => c?.destroy());
    chartInstances.current = [];

    if (deptRef.current) {
      const c = new Chart(deptRef.current.getContext("2d"), {
        type: "bar",
        data: {
          labels: ["Human Resources", "Engineering", "Marketing", "Finance", "IT"],
          datasets: [
            {
              label: "Employees",
              data: [7, 24, 8, 7, 5],
              backgroundColor: Array(5).fill("#4f46e5"),
              borderRadius: 4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { mode: "index", intersect: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: "#f3f4f6" } },
            x: { grid: { display: false } },
          },
        },
      });
      chartInstances.current.push(c);
    }

    if (trendRef.current) {
      const c = new Chart(trendRef.current.getContext("2d"), {
        type: "line",
        data: {
          labels: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
          datasets: [
            {
              label: "Attendance %",
              data: [95, 96, 98, 97, 98, 99],
              borderColor: "#4f46e5",
              backgroundColor: "rgba(79, 70, 229, 0.1)",
              tension: 0.4,
              pointRadius: 5,
              pointBackgroundColor: "#4f46e5",
              fill: true,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { mode: "index", intersect: false } },
          scales: {
            y: { min: 0, max: 100, grid: { color: "#f3f4f6" } },
            x: { grid: { display: false } },
          },
        },
      });
      chartInstances.current.push(c);
    }

    if (leaveRef.current) {
      const c = new Chart(leaveRef.current.getContext("2d"), {
        type: "doughnut",
        data: {
          labels: ["Approved", "Pending", "Rejected"],
          datasets: [
            {
              data: [6, 3, 1],
              backgroundColor: ["#4f46e5", "#f59e0b", "#dc2626"],
              hoverOffset: 4,
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "70%",
          plugins: { legend: { display: false } },
        },
      });
      chartInstances.current.push(c);
    }

    return () => {
      chartInstances.current.forEach(c => c?.destroy());
      chartInstances.current = [];
    };
  }, []);

  // ---------- Handlers ----------
  const disabledNav = (label) => (e) => {
    e.preventDefault();
    // For Option 2, only Dashboard works
    alert(`${label} page coming soon 🚧`);
  };

  const logout = (e) => {
    e.preventDefault();
    localStorage.removeItem("token");
    sessionStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  };

  return (
    <div className="font-sans antialiased">
      {/* Scoped styles to match your original */}
      <style>{`
        :root { --primary-blue: #4f46e5; --sidebar-width: 250px; }
        .dashboard-container { display: block; min-height: 100vh; }
        .sidebar { position: fixed; left: 0; top: 0; bottom: 0; width: var(--sidebar-width); z-index: 50; overflow: hidden; }
        .main-content-wrapper { margin-left: var(--sidebar-width); min-height: 100vh; }
        .nav-item.active, .nav-item:hover { position: relative; background-color: #eef2ff; }
        .nav-item.active a, .nav-item:hover a { color: var(--primary-blue) !important; }
        .nav-item.active::before, .nav-item:hover::before {
          content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background-color: var(--primary-blue);
          border-radius: 0 5px 5px 0; transition: all .2s ease-in-out;
        }
        .submenu-container { height: 0; opacity: 0; overflow: hidden; margin-top: 4px; transition: height 300ms ease-in-out, opacity 300ms ease-in-out; }
        .submenu-container.open { height: 192px; opacity: 1; }
        /* Scrollbars */
        .main-content::-webkit-scrollbar,
        .main-nav::-webkit-scrollbar,
        .secondary-nav-scroll::-webkit-scrollbar,
        .submenu-scroll-area::-webkit-scrollbar,
        .profile-dropdown-scroll::-webkit-scrollbar,
        nav::-webkit-scrollbar { width: 12px; }
        .main-content::-webkit-scrollbar-thumb,
        .main-nav::-webkit-scrollbar-thumb,
        .secondary-nav-scroll::-webkit-scrollbar-thumb,
        .submenu-scroll-area::-webkit-scrollbar-thumb,
        .profile-dropdown-scroll::-webkit-scrollbar-thumb,
        nav::-webkit-scrollbar-thumb {
          background-color: #9e9e9e; border-radius: 6px; border: 3px solid transparent; background-clip: padding-box;
        }
        .main-content::-webkit-scrollbar-thumb:hover,
        .main-nav::-webkit-scrollbar-thumb:hover,
        .secondary-nav-scroll::-webkit-scrollbar-thumb:hover,
        .submenu-scroll-area::-webkit-scrollbar-thumb:hover,
        .profile-dropdown-scroll::-webkit-scrollbar-thumb:hover,
        nav::-webkit-scrollbar-thumb:hover { background-color: #757575; }
        .main-content::-webkit-scrollbar-track,
        .main-nav::-webkit-scrollbar-track,
        .secondary-nav-scroll::-webkit-scrollbar-track,
        .submenu-scroll-area::-webkit-scrollbar-track,
        .profile-dropdown-scroll::-webkit-scrollbar-track,
        nav::-webkit-scrollbar-track { background-color: #f8f8f8; box-shadow: inset -1px 0 0 0 rgba(79,70,229,.1); }
      `}</style>

      {/* Welcome */}
      <h2 className="px-4 md:px-6 pt-4 text-lg font-semibold">
        Welcome, <span>{username}</span> 👋
      </h2>

      {/* Main grid */}
      <div className="dashboard-container">
        {/* Sidebar */}
        <aside className="sidebar bg-white shadow-lg flex flex-col">
          {/* Branding */}
          <div className="p-6 flex items-center space-x-3">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              {/* book-open-check icon not shown in list above; using LayoutDashboard as logo */}
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">HRMS</h1>
          </div>

          {/* User */}
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <img
                onClick={() => setAvatarModal(true)}
                src="/images/Gemini_Generated_Image_2y7nxu2y7nxu2y7n.png"
                alt="Admin Avatar"
                className="rounded-full w-10 h-10 object-cover cursor-pointer"
                title="Click to view larger"
              />
              <div>
                <p className="font-semibold text-gray-800">{username || "Demo Admin"}</p>
                <p className="text-sm text-gray-500">Admin</p>
              </div>
            </div>
          </div>

          {/* Modal for avatar */}
          {avatarModal && (
            <div
              className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
              onClick={() => setAvatarModal(false)}
            >
              <div className="relative max-w-4xl max-h-[90vh] mx-4">
                <button
                  className="absolute top-2 right-2 text-white bg-black/30 hover:bg-black/50 rounded-full p-2 z-50"
                  onClick={() => setAvatarModal(false)}
                >
                  &times;
                </button>
                <img
                  src="/images/Gemini_Generated_Image_2y7nxu2y7nxu2y7n.png"
                  alt="Full avatar"
                  className="w-auto h-auto max-w-full max-h-[90vh] rounded-lg shadow-lg"
                />
              </div>
            </div>
          )}

          {/* Navigation (Option 2: only Dashboard works) */}
          <nav className="main-nav flex-grow overflow-y-auto mt-4">
            <div className="secondary-nav-scroll px-0" style={{ maxHeight: "calc(100vh - 220px)", overflowY: "auto" }}>
              <ul className="space-y-1">
                <li className="nav-item active">
                  <a href="#" className="nav-link flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition">
                    <LayoutDashboard className="w-5 h-5" />
                    <span>Dashboard</span>
                  </a>
                </li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Employees")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><Users className="w-5 h-5"/><span>Employees</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Attendance")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><CalendarCheck className="w-5 h-5"/><span>Attendance</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Recruitment")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><UserPlus className="w-5 h-5"/><span>Recruitment</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Payroll")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><DollarSign className="w-5 h-5"/><span>Payroll</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Performance")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><TrendingUp className="w-5 h-5"/><span>Performance</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Approvals")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><CheckSquare className="w-5 h-5"/><span>Approvals</span></a></li>

                {/* Submenu example (click to open/close, but still disabled targets) */}
                <li className="nav-item">
                  <button
                    onClick={() => setSubmenuOpen(s => !s)}
                    className="w-full text-left flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"
                  >
                    <Shield className="w-5 h-5" />
                    <span>Tools & Settings</span>
                    <ChevronDown
                      id="submenu-icon"
                      className={`w-4 h-4 ml-auto transition-transform ${submenuOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div className={`submenu-container ${submenuOpen ? "open" : ""}`}>
                    <div className="submenu-scroll-area overflow-y-auto px-2" style={{ maxHeight: 192 }}>
                      <ul className="space-y-1">
                        <li><a href="#" onClick={disabledNav("Access Control")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><Shield className="w-4 h-4"/><span>Access Control</span></a></li>
                        <li><a href="#" onClick={disabledNav("Database Config")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><DatabaseIcon/><span>Database Config</span></a></li>
                        <li><a href="#" onClick={disabledNav("Email Templates")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><MailIcon/><span>Email Templates</span></a></li>
                        <li><a href="#" onClick={disabledNav("Notification Prefs")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><Bell className="w-4 h-4"/><span>Notification Prefs</span></a></li>
                        <li><a href="#" onClick={disabledNav("API Keys")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><Gauge className="w-4 h-4"/><span>API Keys</span></a></li>
                        <li><a href="#" onClick={disabledNav("Backup & Restore")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><Archive className="w-4 h-4"/><span>Backup & Restore</span></a></li>
                        <li><a href="#" onClick={disabledNav("Localization")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><Languages className="w-4 h-4"/><span>Localization</span></a></li>
                        <li><a href="#" onClick={disabledNav("Form Customization")} className="flex items-center space-x-3 py-2 px-4 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg ml-4"><FileSliders className="w-4 h-4"/><span>Form Customization</span></a></li>
                      </ul>
                    </div>
                  </div>
                </li>

                <li className="nav-item"><a href="#" onClick={disabledNav("Reports")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><FileText className="w-5 h-5"/><span>Reports</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Integrations")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><GitMerge className="w-5 h-5"/><span>Integrations</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Legal & Compliance")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><Gavel className="w-5 h-5"/><span>Legal & Compliance</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Self Service Portal")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><Handshake className="w-5 h-5"/><span>Self Service Portal</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Security Logs")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><Shield className="w-5 h-5"/><span>Security Logs</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Assets & Inventory")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><Package className="w-5 h-5"/><span>Assets & Inventory</span></a></li>
                <li className="nav-item"><a href="#" onClick={disabledNav("Global Operations")} className="flex items-center space-x-3 py-3 px-6 text-gray-600 hover:bg-gray-50 transition"><Globe className="w-5 h-5"/><span>Global Operations</span></a></li>
              </ul>
            </div>
          </nav>

          {/* Logout pinned bottom */}
          <div className="border-t p-6">
            <a href="#" onClick={logout} className="flex items-center space-x-3 text-gray-600 hover:text-red-500 transition">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </a>
          </div>
        </aside>

        {/* Main content */}
        <div className="main-content-wrapper flex-grow flex flex-col min-h-screen">
          {/* Header */}
          <header className="sticky top-0 bg-white z-10 shadow-sm flex items-center justify-between p-4 md:px-6 border-b border-gray-200">
            <div className="flex items-center bg-gray-100 rounded-lg p-2 max-w-sm w-full">
              <Search className="w-5 h-5 text-gray-500 mr-2" />
              <input type="text" placeholder="Search anything..." className="bg-transparent text-gray-700 outline-none w-full" />
            </div>
            <div className="flex items-center space-x-5">
              <button className="text-gray-500 hover:text-indigo-600 transition"><LineChart className="w-6 h-6" /></button>
              <button className="text-gray-500 hover:text-indigo-600 transition"><Bell className="w-6 h-6" /></button>
              <button className="text-gray-500 hover:text-indigo-600 transition"><Bot className="w-6 h-6" /></button>

              {/* Profile dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(o => !o)}
                  className="flex items-center space-x-2 text-gray-800 cursor-pointer p-1 rounded-lg hover:bg-gray-100 transition focus:outline-none"
                >
                  <span className="text-sm font-medium hidden sm:block">{username || "Demo Admin"}</span>
                  <img src="/images/Gemini_Generated_Image_2y7nxu2y7nxu2y7n.png" alt="Admin Avatar" className="rounded-full w-8 h-8 object-cover" />
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {/* Menu */}
                <div
                  className={`absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 z-20 origin-top-right transition duration-150 ease-out ${profileOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                >
                  <div className="profile-dropdown-scroll max-h-56 overflow-y-auto py-1">
                    <a href="#" onClick={e=>e.preventDefault()} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg mx-1"><User className="w-4 h-4 mr-2"/>Profile</a>
                    <a href="#" onClick={e=>e.preventDefault()} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg mx-1"><Settings className="w-4 h-4 mr-2"/>Settings</a>
                    <div className="border-t my-1 mx-2" />
                    <a href="#" onClick={e=>e.preventDefault()} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg mx-1"><Bell className="w-4 h-4 mr-2"/>Notifications</a>
                    <a href="#" onClick={e=>e.preventDefault()} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg mx-1"><HelpCircle className="w-4 h-4 mr-2"/>Help Desk</a>
                    <a href="#" onClick={e=>e.preventDefault()} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg mx-1"><Lock className="w-4 h-4 mr-2"/>Change Password</a>
                    <a href="#" onClick={e=>e.preventDefault()} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg mx-1"><ClipboardList className="w-4 h-4 mr-2"/>Activity Log</a>
                    <a href="#" onClick={e=>e.preventDefault()} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg mx-1"><CreditCard className="w-4 h-4 mr-2"/>Billing</a>
                    <div className="border-t my-1 mx-2" />
                    <a href="#" onClick={logout} className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg mx-1"><LogOut className="w-4 h-4 mr-2"/>Logout</a>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard content */}
          <main className="main-content flex-grow overflow-y-auto">
            <section className="p-6 md:p-8">
              {/* Title + CTA */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
                  <p className="text-gray-500 mt-1">Complete overview of your organization</p>
                </div>
                <button className="mt-4 md:mt-0 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition">
                  <FileText className="w-5 h-5 inline mr-2" />
                  Generate Report
                </button>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-5 rounded-xl shadow-md border-t-4 border-indigo-500 relative">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Total Employees</h3>
                  <p className="text-3xl font-bold text-gray-900">6</p>
                  <Users className="w-6 h-6 text-gray-300 absolute top-4 right-4" />
                </div>
                <div className="bg-white p-5 rounded-xl shadow-md border-t-4 border-green-500 relative">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Active Departments</h3>
                  <p className="text-3xl font-bold text-gray-900">5</p>
                  <Building2 className="w-6 h-6 text-gray-300 absolute top-4 right-4" />
                </div>
                <div className="bg-white p-5 rounded-xl shadow-md border-t-4 border-purple-500 relative">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Monthly Payroll</h3>
                  <p className="text-3xl font-bold text-gray-900">₹1.8 Cr</p>
                  <CreditCard className="w-6 h-6 text-gray-300 absolute top-4 right-4" />
                </div>
                <div className="bg-white p-5 rounded-xl shadow-md border-t-4 border-amber-500 relative">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Pending Approvals</h3>
                  <p className="text-3xl font-bold text-gray-900">1</p>
                  <Hourglass className="w-6 h-6 text-gray-300 absolute top-4 right-4" />
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Department Distribution</h3>
                  <div className="h-80">
                    <canvas ref={deptRef} />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Attendance Trend</h3>
                  <div className="h-80">
                    <canvas ref={trendRef} />
                  </div>
                </div>
              </div>

              {/* Leave + Activities */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <div className="bg-white p-6 rounded-xl shadow-md flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Leave Requests Status</h3>
                  <div className="flex items-center justify-around flex-grow">
                    <div className="w-48 h-48">
                      <canvas ref={leaveRef} />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <span className="w-3 h-3 rounded-full bg-indigo-600" />
                        <span className="text-gray-700">Approved: </span>
                        <span className="font-semibold">6</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-3 h-3 rounded-full bg-amber-500" />
                        <span className="text-gray-700">Pending: </span>
                        <span className="font-semibold">3</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-3 h-3 rounded-full bg-red-600" />
                        <span className="text-gray-700">Rejected: </span>
                        <span className="font-semibold">1</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h3>
                  <div className="space-y-4">
                    <div className="flex space-x-3">
                      <CheckSquare className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                      <p className="text-gray-700">
                        <span className="font-medium text-gray-900">Sanya Reddy</span> joined the Marketing Team.
                        <span className="text-xs text-gray-500 block sm:inline"> 2 hours ago</span>
                      </p>
                    </div>
                    <div className="flex space-x-3">
                      <AlertTriangle className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                      <p className="text-gray-700">
                        <span className="font-medium text-gray-900">Vikram Patel</span> submitted an annual leave request.
                        <span className="text-xs text-gray-500 block sm:inline"> 4 hours ago</span>
                      </p>
                    </div>
                    <div className="flex space-x-3">
                      <ClipboardList className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                      <p className="text-gray-700">
                        3 new applications for the <span className="font-medium text-gray-900">Product Manager</span> role.
                        <span className="text-xs text-gray-500 block sm:inline"> 6 hours ago</span>
                      </p>
                    </div>
                    <div className="flex space-x-3">
                      <Star className="w-5 h-5 text-purple-500 mt-1 flex-shrink-0" />
                      <p className="text-gray-700">
                        Q3 performance review cycle has started.
                        <span className="text-xs text-gray-500 block sm:inline"> 1 day ago</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

/* Small helper icons that lucide-react doesn't export with the exact kebab names used in HTML */
function DatabaseIcon(props){ return <svg viewBox="0 0 24 24" className={props.className}><path d="M12 3c4.97 0 9 1.34 9 3v12c0 1.66-4.03 3-9 3s-9-1.34-9-3V6c0-1.66 4.03-3 9-3z"/><path d="M3 6c0 1.66 4.03 3 9 3s9-1.34 9-3" fill="none" stroke="currentColor"/><path d="M3 10c0 1.66 4.03 3 9 3s9-1.34 9-3" fill="none" stroke="currentColor"/><path d="M3 14c0 1.66 4.03 3 9 3s9-1.34 9-3" fill="none" stroke="currentColor"/></svg>; }
function MailIcon(props){ return <svg viewBox="0 0 24 24" className={props.className}><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor"/><path d="m22 6-10 7L2 6" fill="none" stroke="currentColor"/></svg>; }
