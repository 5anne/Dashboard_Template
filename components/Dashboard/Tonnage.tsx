/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { useGetTonnageQuery } from '@/redux/api/ownerOverviewApi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const formatYAxis = (value: any) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
    return value;
};

const CustomTooltip = ({ active, payload }: { active?: any, payload?: any }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
                <p className="font-semibold text-gray-800 mb-2">{payload[0].payload.label}</p>
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
                        <span className="text-sm text-gray-600">Delivered:</span>
                        <span className="text-sm font-semibold text-gray-800">
                            {formatYAxis(payload[0].value)}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                        <span className="text-sm text-gray-600">Returned:</span>
                        <span className="text-sm font-semibold text-gray-800">
                            {formatYAxis(payload[1].value)}
                        </span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

const Tonnage = () => {
    const [filter, setFilter] = useState('daily');

    const branchId = useSelector((state: RootState) => state?.dateRange?.id);
    const { data } = useGetTonnageQuery({ branchId, filter });

    const chartData = data?.result?.chartData || [];

    const filters = [
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Weekly' },
        { value: 'monthly', label: 'Monthly' },
        { value: 'yearly', label: 'Yearly' }
    ];

    return (
        <div className="bg-white rounded-lg p-4 md:p-6">
            <div className="md:flex items-center justify-between mb-6">
                <h2 className="text-xl text-[#191919] font-semibold">Tonnage</h2>
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1 my-4 md:my-0">
                    {filters.map((f) => (
                        <button
                            key={f.value}
                            onClick={() => setFilter(f.value)}
                            className={`px-2 md:px-4 py-1.5 rounded-md text-xs md:text-sm font-medium transition-all ${filter === f.value
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-64 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="deliveredGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#059669" stopOpacity={0.05} />
                            </linearGradient>
                            <linearGradient id="returnedGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.05} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                        <XAxis
                            dataKey="label"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6b7280', fontSize: 12 }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6b7280', fontSize: 12 }}
                            tickFormatter={formatYAxis}
                        />
                        <Tooltip content={CustomTooltip} />
                        <Area
                            type="monotone"
                            dataKey="delivered"
                            stroke="#059669"
                            strokeWidth={2}
                            fill="url(#deliveredGradient)"
                        />
                        <Area
                            type="monotone"
                            dataKey="returned"
                            stroke="#f43f5e"
                            strokeWidth={2}
                            fill="url(#returnedGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
                    <span className="text-sm text-gray-600">Delivered</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                    <span className="text-sm text-gray-600">Returned</span>
                </div>
            </div>
        </div>
    );
};

export default Tonnage;