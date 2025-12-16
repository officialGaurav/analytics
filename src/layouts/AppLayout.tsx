import Header from "@/components/organisms/Header";
import NavBar from "@/components/organisms/NavBar";
import { Outlet } from "react-router-dom";

export default function AppLayout() {

    return (
        <div className="w-full min-h-screen">
            {/* ===== Top Header (Global) ===== */}
            <Header />
            {/* ===== Secondary Navigation (Page nav) ===== */}
            <NavBar />
            <Outlet />
        </div>

    )
}