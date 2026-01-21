"use client";

import Image from "next/image";
import items from "@/assets/logo.png";
import orders from "@/assets/logo.png";
import revenue from "@/assets/logo.png";
import delivery from "@/assets/logo.png";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { useGetOwnerOverviewQuery } from "@/redux/api/ownerOverviewApi";

const DashboardStat = () => {
    const startDate = useSelector((state: RootState) => state.dateRange.startDate);
    const endDate = useSelector((state: RootState) => state.dateRange.endDate);

    const { data: overviewData } = useGetOwnerOverviewQuery({
        startDate: startDate ? startDate.replaceAll("/", "-") : new Date().toISOString().split("T")[0],
        endDate: endDate ? endDate.replaceAll("/", "-") : new Date().toISOString().split("T")[0],
        type: "overview",
    });

    const stats = [
        { metric: "Total Orders", img: orders, value: overviewData?.result?.totalOrders },
        { metric: "Revenue", img: revenue, value: overviewData?.result?.totalRevenue },
        { metric: "Total Quantity", img: items, value: overviewData?.result?.totalWeightInKG },
        { metric: "New Customers", img: revenue, value: overviewData?.result?.totalNewUser },
        { metric: "Total Delivery Summary", img: delivery },
    ]

    return (
        <div>
            <div className="responsive-grid">
                {
                    stats?.map((stat, idx) => (
                        <div
                            key={idx}
                            className={`bg-white rounded-lg border hover:border-[#1F5D16] cursor-pointer flex justify-between items-center gap-2 p-5`}
                        >
                            <div>
                                <h1 className="text-[#817F9B] text-sm">{stat?.metric}</h1>
                                <div className="text-[#1C1A3C] text-[22px] font-semibold mt-2.5">
                                    {stat?.value}
                                </div>
                            </div>
                            <div>
                                <Image
                                    src={stat?.img}
                                    alt="Image"
                                    height={100}
                                    width={100}
                                    className="w-11 h-11"
                                    priority
                                />
                            </div>
                        </div>
                    ))
                }
            </div>

            <style>
                {`
                    .responsive-grid {
                        display: grid;
                        grid-template-columns: repeat(1, minmax(0, 1fr));
                        gap: 1.5rem;
                    }

                    @media (min-width: 450px) {
                            .responsive-grid {
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                        }
                    }

                    @media (min-width: 725px) and (max-width: 1279px) {
                            .responsive-grid {
                            grid-template-columns: repeat(3, minmax(0, 1fr));
                        }
                    }

                    @media (min-width: 1280px) and (max-width: 1443px) {
                            .responsive-grid {
                            grid-template-columns: repeat(4, minmax(0, 1fr));
                        }
                    }

                    @media (min-width: 1444px) {
                            .responsive-grid {
                            grid-template-columns: repeat(5, minmax(0, 1fr));
                        }
                    }
                `}
            </style>
        </div>
    );
};

export default DashboardStat;