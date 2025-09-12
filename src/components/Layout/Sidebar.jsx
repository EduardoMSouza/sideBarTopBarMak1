// src/components/Layout/Sidebar.jsx

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Zap, ChevronDown } from "lucide-react";
import { menuItems } from "./menuItems";

// Variáveis com classes do Tailwind
const styles = {
    container:
        "w-64 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r" +
        " border-slate-200/50 dark:border-slate-700/50 flex flex-col",
    logoWrapper:
        "p-4 border-b border-slate-200/50 dark:border-slate-700/50",
    logoLink: "flex items-center space-x-3",
    logoIcon:
        "w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl " +
        "flex items-center justify-center shadow-lg",

    logoText: "text-xl font-bold text-slate-800 dark:text-white",

    nav: "flex-1 p-4 space-y-1 overflow-y-auto",

    // Links principais
    navLink: "flex items-center justify-between p-3 rounded-xl transition-all duration-200",
    navLinkActive: "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg",
    navLinkInactive:
        "text-slate-700 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50",

    // Botão com submenu
    submenuButton:
        "w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200" +
        " text-slate-700 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50",

    submenuChevron: "w-5 h-5 transition-transform",

    // Submenu
    submenuWrapper: "pl-6 pt-2 space-y-1",
    submenuLink:
        "flex items-center space-x-3 p-2.5 rounded-xl transition-all duration-200 text-sm",
    submenuLinkActive: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    submenuLinkInactive:
        "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50",
};

export function Sidebar() {
    const [openSubMenu, setOpenSubMenu] = useState(null);

    const toggleSubMenu = (id) => {
        setOpenSubMenu(openSubMenu === id ? null : id);
    };

    return (
        <div className={styles.container}>
            {/* Logo */}
            <div className={styles.logoWrapper}>
                <a href="#" className={styles.logoLink}>
                    <div className={styles.logoIcon}>
                        <Zap className="w-6 h-6 text-white" />
                    </div>
                    <span className={styles.logoText}>MyApp</span>
                </a>
            </div>

            {/* Navegação */}
            <nav className={styles.nav}>
                {menuItems.map((item) => (
                    <React.Fragment key={item.id}>
                        {!item.children && (
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `${styles.navLink} ${
                                        isActive ? styles.navLinkActive : styles.navLinkInactive
                                    }`
                                }
                            >
                                <div className="flex items-center space-x-3">
                                    {item.icon}
                                    <span className="font-medium">{item.name}</span>
                                </div>
                                {typeof item.badge === "number" && (
                                    <span className="ml-2 text-xs bg-red-500 text-white rounded-full px-2 py-0.5">
                                        {item.badge}
                                    </span>
                                )}
                            </NavLink>
                        )}

                        {item.children && (
                            <div>
                                <button
                                    onClick={() => toggleSubMenu(item.id)}
                                    className={styles.submenuButton}
                                >
                                    <div className="flex items-center space-x-3">
                                        {item.icon}
                                        <span className="font-medium">{item.name}</span>
                                    </div>
                                    <ChevronDown
                                        className={`${styles.submenuChevron} ${
                                            openSubMenu === item.id ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                {openSubMenu === item.id && (
                                    <div className={styles.submenuWrapper}>
                                        {item.children.map((child) => (
                                            <NavLink
                                                key={child.id}
                                                to={child.path}
                                                className={({ isActive }) =>
                                                    `${styles.submenuLink} ${
                                                        isActive
                                                            ? styles.submenuLinkActive
                                                            : styles.submenuLinkInactive
                                                    }`
                                                }
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                                                <span>{child.name}</span>
                                            </NavLink>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </nav>
            {/* Footer user card */}
            <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 rounded-xl p-3">
                    <div className="flex items-center space-x-3">
                        <img src="/src/assets/jayCutleGordo.png" alt="User" className="w-8 h-8 rounded-full" />
                        <div>
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Alex Johnson</p>
                            <p className="text-xs text-slate-500">Administrator</p>
                        </div>
                    </div>
                    <button className="text-xs px-2 py-1 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}
