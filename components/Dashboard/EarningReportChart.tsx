/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from "recharts";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useGetEarningReportsQuery } from "@/redux/api/ownerOverviewApi";

const ACTIVE_COLOR = "#1F5D16";
const INACTIVE_COLOR = "#1F5D1666";

const formatYAxis = (value: any) => {
    const num = Number(value);
    if (Number.isNaN(num)) return String(value);
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${Math.round(num / 1000)}k`;
    return num.toString();
};

const CustomTooltip = ({ active, payload, label, type }: any) => {
    if (!active || !payload?.length) return null;

    const value = payload[0].value;

    return (
        <div className="bg-white shadow-md rounded-lg px-4 py-2 text-sm">
            <p className="font-medium">{label}</p>
            <p className="text-gray-600">
                {type === "Revenue" ? `₹ ${value.toLocaleString()}` : value}
            </p>
        </div>
    );
};


export default function EarningReportChart() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [filter, setFilter] = useState("monthly");
    const [type, setType] = useState("Revenue");

    const { data } = useGetEarningReportsQuery({ dataType: type, filter: filter });

    return (
        <div className="bg-white rounded-xl p-4 md:p-6 space-y-4 h-full">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                <h2 className="text-xl text-[#191919] font-semibold">Earning Report</h2>

                <div className="flex gap-2">
                    <Select value={filter} onValueChange={setFilter}>
                        <SelectTrigger className="md:w-30 px-2 py-1 md:px-5 md:py-4">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="yearly">Yearly</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select value={type} onValueChange={setType}>
                        <SelectTrigger className="w-40 px-2 py-1 md:px-5 md:py-4">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Revenue">Revenue (₹)</SelectItem>
                            <SelectItem value="Quantity">Quantity (kg)</SelectItem>
                            <SelectItem value="Orders">Orders</SelectItem>
                            <SelectItem value="NewCustomer">New Customer</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Chart */}
            <div className="h-70">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data?.result?.chartData}
                        barSize={28}
                        onMouseLeave={() => setActiveIndex(null)}
                    >
                        <XAxis
                            dataKey="label"
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={formatYAxis}
                        />
                        <Tooltip content={<CustomTooltip type={type} />} />

                        <Bar
                            dataKey="value"
                            radius={[8, 8, 0, 0]}
                            onMouseMove={(_, index) => setActiveIndex(index)}
                        >
                            {data?.result?.chartData?.map((_: any, index: number) => (
                                <Cell
                                    key={index}
                                    fill={index === activeIndex ? ACTIVE_COLOR : INACTIVE_COLOR}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}