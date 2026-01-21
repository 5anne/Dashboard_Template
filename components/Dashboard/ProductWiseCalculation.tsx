/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetProductCalculationsQuery } from "@/redux/api/ownerOverviewApi";
import { RootState } from "@/redux/store/store";
import { useSelector } from "react-redux";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";

const COLORS = [
    "#D4F000", // Banana Robusta
    "#FFA500", // Pineapple Kerala
    "#FFB000", // Mango Neelam Premium
    "#4CAF50", // Watermelon Kiran
    "#1B5E20", // Mango
];

export default function ProductWiseCalculation() {
    const startDate = useSelector((state: RootState) => state.dateRange.startDate);
    const endDate = useSelector((state: RootState) => state.dateRange.endDate);

    const { data } = useGetProductCalculationsQuery({
        startDate: startDate ? startDate.replaceAll("/", "-") : new Date().toISOString().split("T")[0],
        endDate: endDate ? endDate.replaceAll("/", "-") : new Date().toISOString().split("T")[0]
    });

    return (
        <div className="bg-white rounded-xl p-4 md:p-6 w-full h-full">
            <h3 className="text-xl text-[#191919] font-semibold mb-4">
                Product wise Calculation
            </h3>

            <div className="relative h-56">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data?.result?.products}
                            dataKey="weightTon"
                            nameKey="product"
                            innerRadius={70}
                            outerRadius={95}
                            startAngle={180}
                            endAngle={-180}
                            paddingAngle={2}
                        >
                            {data?.result?.products?.map((_: any, index: number) => (
                                <Cell
                                    key={index}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs text-gray-500">Total</span>
                    <span className="text-lg font-semibold">
                        {data?.result?.totalWeightTon.toFixed(1)} ton
                    </span>
                </div>
            </div>

            {/* Legend */}
            <div className="mt-4 grid grid-cols-2 gap-y-2 text-xs">
                {data?.result?.products?.map((item: any, index: number) => (
                    <div key={item.product} className="flex items-center gap-2">
                        <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="text-gray-600">{item.product}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}