import { Outlet } from 'react-router-dom'
import { Sidebar } from "../sidebar/SideBar";
import "./Layout.css";
import type { navLinks } from "../sidebar/navlinks.interface";

interface Props {
    title: string;
}

const links : navLinks[] = [
    {
        label: "student",
        url: "/student"
    },
    {
        label: "teacher",
        url: "/teacher"
    }

]

export function Layout({ title }: Props) {
    return (
        <div className="layout">
            <Sidebar title={title} navLink={links}/>
            <main className="main-content"><Outlet /></main>
        </div>
    );
}
