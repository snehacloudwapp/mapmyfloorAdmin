import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { LuLayoutGrid } from "react-icons/lu";
import { HiOutlineUserCircle } from "react-icons/hi";
import { FaTimeline, FaHand, FaCircleUser } from "react-icons/fa6";
import { FaUserTie } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import { MdGroup, MdOutlineContentCopy } from "react-icons/md";
import { HiNewspaper } from "react-icons/hi2";
import { RiGalleryLine } from "react-icons/ri";
import { CgMoreO } from "react-icons/cg";
import { TbReport } from "react-icons/tb";
import { CiViewList } from "react-icons/ci";
import { LuCalendarDays } from "react-icons/lu";
import { IoHomeOutline } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa6";


import Logo from '/images/logo/logo.png'
import { IoMdSettings } from "react-icons/io";

/* ================= ICON WRAPPER ================= */
const ICON_WRAPPER = "flex items-center justify-center shrink-0";

/* ================= SVG ICONS ================= */
export const ChevronDownIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    width="100%"
    height="100%"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/* ================= SIDEBAR CONFIG ================= */
export const sidebarConfig = [
  {
    section: "MAIN",
    items: [

      { label: "Dashboard", path: "/", icon: LuLayoutGrid, size: 18 },
      { label: "User", path: "/users", icon: FaCircleUser, size: 20 },
      { label: "All Property", path: "/allpropery", icon: FaCircleUser, size: 20 },
      { label: "All Category", path: "/allcategory", icon: FaCircleUser, size: 20 },
      { label: "All Environment", path: "/allenviroment", icon: FaCircleUser, size: 20 },
      {
        label: "Property Listing",
        icon: IoHomeOutline,
        size: 20,
        children: [

          { label: "Complete Cashbox", path: "/complete-cashbox", size: 16 },
          { label: "All Cashbox", path: "/all-cashbox", size: 16 },
          { label: "Bank  Withdrawals", path: "/bank-withdrawals", size: 16 },
        ],
      },

      {
        label: "Others",
        icon: MdOutlineContentCopy,
        size: 20,
        children: [
          { label: "Help Center", path: "/help-center", size: 16 },
          { label: "FAQ", path: "/faqs", size: 16 },
          { label: "Terms & Condition", path: "/terms-condition", size: 16 },
          { label: "Privacy Policy", path: "/privacy-policy", size: 16 },

        ],
      },
      {
        label: "Settings",
        icon: IoMdSettings,
        size: 16,
        children: [
          {
            label: "Change Password", path: "/change-password", size: 16
          }

        ],
      },
    ],
  },
];

/* ================= SIDEBAR ITEM ================= */
function SidebarItem({ item, pathname, closeSidebar }) {
  const hasChildren = item.children?.length;
  const isActive = item.path === pathname;
  const Icon = item.icon;
  const iconSize = item.size || 18;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (hasChildren) {
      setOpen(item.children.some(c => c.path === pathname));
    }
  }, [pathname, hasChildren, item.children]);

  const handleClick = () => {
    // Close sidebar only on mobile
    if (window.innerWidth < 1024) closeSidebar();
  };

  if (hasChildren) {
    return (
      <div className="space-y-2">
        <button
          onClick={() => setOpen(!open)}
          className={`group w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition
            ${open
              ? "bg-gray-100 text-gray-900"
              : "text-white hover:bg-gray-100 hover:text-gray-900"
            }`} >
          <div className="flex items-center gap-3 min-w-0">
            <span className={`${ICON_WRAPPER} text-gray-200 group-hover:text-gray-500`}>
              <Icon size={iconSize} />
            </span>

            <span className="truncate">{item.label}</span>
          </div>

          <span className="w-4 h-4 shrink-0">
            <ChevronDownIcon
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </span>
        </button>

        {open && (
          <ul className="ml-8 space-y-1 border-l border-gray-300 pl-4">
            {item.children.map(child => {
              const active = pathname === child.path;
              const ChildIcon = child.icon;
              const childSize = child.size || 16;
              return (
                <li key={child.path}>
                  <Link
                    to={child.path}
                    onClick={handleClick} // ✅ Close on mobile only
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition
                      ${active
                        ? "bg-blue-50 text-blue-600 font-medium"
                        : "text-white hover:bg-gray-100 hover:text-gray-800"
                      }`}
                  >
                    {ChildIcon && <ChildIcon size={childSize} className="flex-shrink-0" />}
                    <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-blue-600" : "bg-gray-300"}`} />
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.path}
      onClick={handleClick} // ✅ Close on mobile only
      className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition
        ${isActive
          ? "bg-blue-50 text-blue-600"
          : "text-white hover:bg-gray-100 hover:text-gray-900"
        }`}
    >
      {isActive && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r bg-blue-600" />}

      <span className={`${ICON_WRAPPER} ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`}>
        <Icon size={iconSize} />
      </span>

      {item.label}
    </Link>
  );
}


/* ================= SIDEBAR ================= */
export default function AppSidebar({ sidebarOpen, closeSidebar }) {
  const { pathname } = useLocation();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-65 bg-[radial-gradient(115.45%_89.59%_at_20.37%_10.38%,#3B9BD6_0%,#08539F_100%)] border-r border-gray-300
        transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Logo */}
      <Link to="/" onClick={closeSidebar}>
        <div className="flex h-22 items-center justify-center px-6 border-b border-gray-200 z-20 bg-[#3B9BD6]">
          <img src={Logo} alt="Logo" className="h-15 w-15" />
        </div>
      </Link>

      {/* Menu */}
      <nav className="h-[80vh] overflow-y-auto px-3 py-6 space-y-8 scrollbar-hide">
        {sidebarConfig.map(section => (
          <div key={section.section}>
            <p className="mb-3 px-3 text-[11px] font-semibold tracking-wider text-gray-200 uppercase">
              {section.section}
            </p>

            <div className="space-y-2">
              {section.items.map(item => (
                <SidebarItem
                  key={item.label}
                  item={item}
                  pathname={pathname}
                  closeSidebar={closeSidebar}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}

