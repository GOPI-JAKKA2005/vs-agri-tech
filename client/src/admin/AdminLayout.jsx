import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FiBell, FiFlag, FiGrid, FiImage, FiInbox, FiLogOut, FiPackage, FiVideo } from "react-icons/fi";
import { useAuth } from "../contexts/useAuth";
import { logo } from "../data/siteData";

const adminLinks = [
  { label: "Dashboard", href: "/admin/dashboard", icon: FiGrid },
  { label: "Products", href: "/admin/products", icon: FiPackage },
  { label: "Images", href: "/admin/gallery", icon: FiImage },
  { label: "Videos", href: "/admin/videos", icon: FiVideo },
  { label: "Announcements", href: "/admin/announcements", icon: FiBell },
  { label: "Festival Banners", href: "/admin/festival-banners", icon: FiFlag },
  { label: "Contacts", href: "/admin/contacts", icon: FiInbox }
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-bold transition ${
    isActive ? "bg-agri-green text-white" : "text-slate-700 hover:bg-agri-field hover:text-agri-green"
  }`;

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white p-5 lg:block">
        <img src={logo} alt="VS AGRI TECH" className="h-24 w-full rounded-md object-contain" />
        <nav className="mt-8 space-y-2">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink key={link.href} to={link.href} className={linkClass}>
                <Icon aria-hidden="true" />
                {link.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex min-h-[72px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-agri-green">Admin Portal</p>
              <p className="text-sm font-bold text-slate-600">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-agri-ink px-4 py-2 text-sm font-bold text-white transition hover:bg-agri-blue"
            >
              <FiLogOut aria-hidden="true" />
              Logout
            </button>
          </div>
          <nav className="flex gap-2 overflow-x-auto border-t border-slate-200 px-4 py-3 lg:hidden">
            {adminLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink key={link.href} to={link.href} className={linkClass}>
                  <Icon aria-hidden="true" />
                  {link.label}
                </NavLink>
              );
            })}
          </nav>
        </header>
        <main className="px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}