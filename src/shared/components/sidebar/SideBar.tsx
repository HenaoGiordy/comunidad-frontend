import { useState } from "react";
import "./SideBar.css";
import type { navLinks } from "./navlinks.interface"

interface Props {
    title: string,
    navLink : navLinks[]
}

export function Sidebar({ title, navLink }: Props) {

    const [isOpen, setIsOpen] = useState(true);

    return (
        <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
            <div className="sidebar-content">
                <h2 className="sidebar-title">{title}</h2>
                <nav className="sidebar-nav">
                    {
                        navLink?.map((link) => (
                            <a key={link.label} href={link.url}>{link.label}</a>
                        ))
                    }
                </nav>
            </div>

            <button
                className="toggle-btn"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Cerrar sidebar" : "Abrir sidebar"}
                aria-expanded={isOpen}>
                <svg
                    className="arrow-icon"
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="18 15 12 9 6 15" />
                </svg>
            </button>
        </aside>
    );
}