import Navbar from "@/components/Navbar/Navbar";
import TopNavbar from "@/components/Navbar/TopNavbar";
import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Home Health Staffing",
  description: "",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <Navbar />
      <div className="w-full overflow-y-auto bg-[#F6F6F6]">
        <TopNavbar />
        <div className="p-3 mt-24">{children}</div>
      </div>
    </div>
  );
}
