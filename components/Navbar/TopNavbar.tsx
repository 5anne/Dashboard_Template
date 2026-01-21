/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

import Link from "next/link";
import Image from "next/image";
import user from "@/assets/logo.png";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";

import { DatePicker } from "antd";
import { Badge, Modal, message as AntMessage } from "antd";

import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { setIsSidebarOpen } from "@/redux/features/authSlice";
import { useGetAllBranchesQuery } from "@/redux/api/branchApi";
import { useGetMyProfileQuery } from "@/redux/api/settingsApi";
import { useGetMyNotificationsQuery } from "@/redux/api/notificationApi";
import { setBranch, setDateRange } from "@/redux/features/dateRangeSlice";

const TopNavbar = () => {
  const pathname = usePathname();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRangeOpen, setIsRangeOpen] = useState(false);

  const { RangePicker } = DatePicker;
  const dateFormat = "YYYY/MM/DD";

  const dispatch = useDispatch();
  const isSidebar = useSelector((state: RootState) => state.auth.isSidebarOpen);
  const role = useSelector((state: RootState) => state.auth.role);

  const { data: profileData } = useGetMyProfileQuery(undefined);
  const { data: notificationsData } = useGetMyNotificationsQuery(undefined);
  const { data: allBranches } = useGetAllBranchesQuery(undefined);

  const unreadCount = notificationsData?.result?.notifications?.filter((n: any) => !n.isRead).length;

  return (
    <>
      <div className="bg-white flex justify-between items-center gap-2 h-22.5 fixed z-20 top-0 lg:left-62.5 xl:left-71.5 right-0 w-full lg:w-[calc(100%-250px)] xl:w-[calc(100%-286px)] px-6">

        <div className="flex justify-start items-center gap-4">
          <Button onClick={() => dispatch(setIsSidebarOpen(!isSidebar))} className="p-2 text-black rounded-md bg-white shadow-md lg:hidden">
            {isSidebar ? <IoClose size={20} /> : <FiMenu size={20} />}
          </Button>
          <h1 className="text-sm md:text-2xl text-[#2D2D2D] font-bold">Overview</h1>
        </div>

        <div className="flex justify-end items-center gap-2 lg:gap-4">
          {/* Desktop calendar */}
          <div className="hidden md:flex">
            <RangePicker
              open={isRangeOpen}
              onOpenChange={(open) => setIsRangeOpen(open)}
              format={dateFormat}
              onChange={(values) => {
                if (!values) return;

                dispatch(
                  setDateRange({
                    startDate: values[0]!.format(dateFormat),
                    endDate: values[1]!.format(dateFormat),
                  })
                );

                setIsRangeOpen(false);
              }}
            />
          </div>

          {
            role === "Owner" &&
            <Select
              onValueChange={(value) => {
                const selectedBranch = allBranches?.result?.find(
                  (branch: any) => branch.id === value
                );

                dispatch(
                  setBranch({
                    id: selectedBranch?.id,
                    name: selectedBranch?.name,
                  })
                );
              }}
            >
              <SelectTrigger className="py-1 md:py-2 max-w-10 md:max-w-full pl-3">
                <SelectValue placeholder="Select branch" />
              </SelectTrigger>

              <SelectContent className="mt-10">
                {allBranches?.result?.map((branch: any) => (
                  <SelectItem key={branch.id} value={branch.id}>
                    {branch.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          }

          {/* Mobile calendar trigger */}
          <Button
            onClick={() => setIsModalOpen(true)}
            className="md:hidden bg-[#F5F5F5] rounded-full p-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#64748B]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </Button>

          <Modal
            open={isModalOpen}
            onCancel={() => setIsModalOpen(false)}
            footer={null}
            centered
            className="md:hidden"
            closeIcon={false}
          >
            <RangePicker
              format={dateFormat}
              className="w-full"
              onChange={(values) => {
                if (!values) return;

                dispatch(
                  setDateRange({
                    startDate: values[0]!.format(dateFormat),
                    endDate: values[1]!.format(dateFormat),
                  })
                );
                setIsModalOpen(false);
              }}
            />
          </Modal>

          {/* Notification Icon */}
          <Link
            href="/notifications"
            className={`rounded-full px-2 py-1 h-full cursor-pointer ${pathname === '/notifications' ? "bg-[#C5219A]" : "bg-[#F5F5F5]"}`}
          >
            <Badge count={unreadCount} size="small">
              <IoMdNotificationsOutline size={24} color={pathname === '/notifications' ? "#FFFFFF" : "#64748B"} />
            </Badge>
          </Link>

          {/* Profile */}
          <Link href='/settings' className="flex justify-center items-center gap-3 text-[#636F85] font-medium bg-[#F5F5F5] rounded-3xl h-full cursor-pointer">
            <Image
              src={profileData?.result?.profileImage || user}
              height={50}
              width={50}
              alt="avatar"
              className="rounded-full w-8 md:w-10 h-8 md:h-10"
              priority
            />
          </Link>
        </div>
      </div>
    </>
  );
};

export default TopNavbar;
