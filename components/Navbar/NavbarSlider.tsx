"use client";

import Link from "next/link";
import Image from "next/image";
import Cookies from "js-cookie";
import { usePathname, useRouter } from "next/navigation";

import logo from "@/assets/preview.png";
import { LucideWallet } from "lucide-react";
import { TfiStatsUp } from "react-icons/tfi";
import { RxDashboard } from "react-icons/rx";
import { BsShopWindow } from "react-icons/bs";
import { PiUsersThreeBold } from "react-icons/pi";
import { AiOutlineProduct } from "react-icons/ai";
import { IoSettingsOutline } from "react-icons/io5";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { IoPricetagsOutline } from "react-icons/io5";
import { TbHexagonLetterT, TbPhotoSensor, TbTruckDelivery } from "react-icons/tb";

import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { useSelector } from 'react-redux';
import { logout } from "@/redux/features/authSlice";
import { useAuth } from '@/redux/features/authSlice';
import { MdOutlineChecklist } from "react-icons/md";
import { AppDispatch, RootState } from "@/redux/store/store";

const NavbarSlider = () => {
  const path = usePathname();
  const router = useRouter();
  const authState = useSelector(useAuth);
  const dispatch = useDispatch<AppDispatch>();
  const isSidebar = useSelector((state: RootState) => state.auth.isSidebarOpen)

  const navigation = [
    ...(authState.role === "Admin"
      ? [
        {
          label: "Dispatch Product",
          route: "/admin/dispatch-product",
          iconPath: <BsShopWindow size={24} />,
        }
      ] :
      authState.role === "SuperAdmin"
        ? [
          {
            label: "Live Photo",
            route: "/super/live-photo",
            iconPath: <TbPhotoSensor size={24} />,
          },
          {
            label: "Dashboard",
            route: "/super/dashboard",
            iconPath: <RxDashboard size={24} />,
          },
          {
            label: "Products",
            route: "/super/products",
            iconPath: <AiOutlineProduct size={24} />,
          },
          {
            label: "Sales",
            route: "/super/sales",
            iconPath: <IoPricetagsOutline size={24} />,
          },
          {
            label: "Wallet",
            route: "/super/wallet",
            iconPath: <LucideWallet size={24} />,
          },
          {
            label: "All customer list",
            route: "/super/customer-list",
            iconPath: <MdOutlineChecklist size={24} />,
          },
        ] :
        authState.role === "Owner"
          ? [
            {
              label: "Dashboard",
              route: "/owner/dashboard",
              iconPath: <RxDashboard size={24} />,
            },
            {
              label: "My Customer",
              route: "/owner/my-customer",
              iconPath: <PiUsersThreeBold size={24} />,
            },
            {
              label: "My Trips",
              route: "/owner/my-trips",
              iconPath: <TbTruckDelivery size={24} />,
            },
            {
              label: "Sales Report",
              route: "/owner/sales-report",
              iconPath: <TfiStatsUp size={24} />,
            },
            {
              label: "Tools",
              route: "/owner/tools",
              iconPath: <TbHexagonLetterT size={24} />,
            },
          ] : []
    ),
    { label: "Dashboard", route: "/", iconPath: <RxDashboard size={24} /> },
    {
      label: "Products",
      route: "/products",
      iconPath: <AiOutlineProduct size={24} />,
    },
    { label: "Settings", route: "/settings", iconPath: <IoSettingsOutline size={24} /> },
  ];

  const handleLogOut = () => {
    dispatch(logout());
    Cookies.remove("token");
    router.push("/login");
  };

  return (
    <div className={`h-screen bg-white ${(isSidebar && window.innerWidth < 1024) ? "absolute z-20" : "hidden lg:block"}`}>
      {/* Sidebar Content */}
      <aside
        className="duration-300 flex flex-col justify-between h-[calc(100%-80px)] font-inter w-62.5 xl:w-71.5">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <Link href="/" className="hidden lg:flex justify-center m-6">
            <Image
              width={250}
              height={100}
              className="w-37.5 h-auto"
              src={logo}
              alt="logo_image"
              priority
            />
          </Link>

          {/* Navigation */}
          <div className="flex flex-col pt-22.5 lg:pt-0">
            <ul className="m-4 lg:m-6">
              {navigation?.map((item) => (
                <li key={item?.route}>
                  <Link
                    href={item?.route}
                    className={`flex items-center gap-2 mb-2 rounded-lg hover:bg-[#C5219A] hover:text-white transition-colors duration-300 ease-in-out justify-start px-4 py-2
                    ${path === item?.route ? "bg-[#C5219A] text-white" : "text-[#636F85]"}`}>
                    <div className="flex justify-center items-center">{item?.iconPath}</div>
                    <p className="text-sm xl:text-base">{item?.label}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spacer to push logout to bottom */}
          <div className="grow"></div>

          {/* Logout Button */}
          <div className="mt-auto p-6">
            <Button
              onClick={handleLogOut}
              className="flex items-center justify-start gap-2 text-[#D00E11] hover:text-red-400 transition-colors rounded-md bg-[#D00E111A] hover:bg-[#EF444433] w-full py-2 px-4"
            >
              <RiLogoutCircleRLine size={18} />
              <span className="text-lg">Log out</span>
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default NavbarSlider;
