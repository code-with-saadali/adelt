"use client";

import { usePathname } from "next/navigation";
import Navbar from "../_components/Navbar";
import SideBar from "../_components/SideBar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const hideNavbar = pathname.startsWith("/cases");

  return (
    <>
      <SideBar />
      {!hideNavbar && <Navbar />}
      {children}
    </>
  );
}