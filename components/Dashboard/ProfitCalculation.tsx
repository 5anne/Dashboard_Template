/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import Link from "next/link";
import Image from "next/image";
import defaultImg from "@/assets/no-img.jpg";

import { Button } from "@/components/ui/button";
import Pagination from "@/components/ui/pagination";
import DataTable from "@/components/Common/DataTable";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { useGetProfitCalculationsQuery } from "@/redux/api/ownerOverviewApi";

const ProfitCalculation = () => {
    const pathname = usePathname();
    const [currentPage, setCurrentPage] = useState(1);
    const branchId = useSelector((state: RootState) => state?.dateRange?.id);
    const startDate = useSelector((state: RootState) => state.dateRange.startDate);
    const endDate = useSelector((state: RootState) => state.dateRange.endDate);

    const { data } = useGetProfitCalculationsQuery({
        currentPage: pathname === "/owner/dashboard" ? 1 : currentPage,
        startDate: startDate ? startDate.replaceAll("/", "-") : new Date().toISOString().split("T")[0],
        endDate: endDate ? endDate.replaceAll("/", "-") : new Date().toISOString().split("T")[0],
        branchId,
        type: "avarageSelling"
    });

    const formattedData = data?.result?.products?.slice(0, 5).map((entry: any) => ({
        Id: entry?.categoryId,
        Product: (
            <div className="flex justify-start items-center gap-2.5">
                <Image
                    src={entry?.categoryImage || defaultImg}
                    alt={entry?.product || "Product"}
                    height={100}
                    width={100}
                    className="w-10 h-10 rounded-md border"
                    priority
                />
                <div>
                    <h1 className="text-[#2D2D2D] text-xs">
                        {entry?.product || "N/A"}
                    </h1>
                    <p className="text-[10px] text-gray-500">
                        {entry?.categoryName || "N/A"}
                    </p>
                </div>
            </div>
        ),
        "Weight (kg)": entry?.weightKg ?? 0,
        "Weight (ton)": entry?.weightTon ?? 0,
        "Deliveries": entry?.deliveryCount ?? 0,
        "Total Revenue": entry?.totalRevenue
            ? `₹ ${entry.totalRevenue}`
            : "₹ 0",
        "Profit": entry?.totalProfit
            ? `₹ ${entry.totalProfit}`
            : "₹ 0",
        "Loss": entry?.totalLoss
            ? `₹ ${entry.totalLoss}`
            : "₹ 0",
        "Margin (%)": entry?.margin ?? 0,
    }));

    return (
        <div className="bg-white rounded-lg p-4 md:p-6 h-full">
            <div className="flex flex-wrap justify-between items-center gap-4">
                <h1 className="text-xl text-[#191919] font-semibold">Profit & Loss Calculation</h1>

                {
                    pathname === "/owner/dashboard" &&
                    <Link href="/owner/profit-loss-calculation" className="text-[#1F5D16] text-sm font-medium hover:underline">See All</Link>
                }
            </div>

            {
                pathname === "/owner/dashboard" ?
                    <DataTable
                        data={formattedData?.slice(0, 5)}
                    /> :
                    <DataTable
                        data={formattedData}
                    />
            }

            {
                pathname === "/owner/profit-loss-calculation" &&
                <div className='flex flex-col md:flex-row justify-between items-center gap-6 mt-8'>
                    {
                        formattedData?.length ?
                            <div className='text-base text-[#4A4A4A] flex items-center justify-start gap-2'>
                                <span>Showing</span>
                                <Button
                                    variant="default"
                                    size="icon"
                                    className="h-8 w-8 bg-[#F2F2F2] text-black rounded-md hover:bg-[#F2F2F2]"
                                >
                                    {formattedData?.length}
                                </Button>
                                <span>out of {data?.result?.metadata?.totalProducts}</span>
                            </div> :
                            <></>
                    }

                    {
                        data?.result?.metadata?.totalProducts ?
                            <Pagination totalPage={data?.result?.metadata?.totalProducts / 10} setCurrentPage={setCurrentPage} currentPage={currentPage} /> :
                            <></>
                    }
                </div>
            }
        </div>
    );
};

export default ProfitCalculation;