import type { ReactNode } from "react";
import { Sidebar } from "../sidebar/SideBar";
import "./Layout.css";
import type { navLinks } from "../sidebar/navlinks.interface";

interface Props {
    title: string;
    children: ReactNode;
}

const links : navLinks[] = [
    {
        label: "Inicio",
        url: "/inicio"
    },
    {
        label: "Perfil",
        url: "/perfil"
    }

]

export function Layout({ title, children }: Props) {
    return (
        <div className="layout">
            <Sidebar title={title} navLink={links}/>
            <main className="main-content">{children}</main>
        </div>
    );
}
