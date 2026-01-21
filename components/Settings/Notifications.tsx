/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from 'react';
import { Button } from '../ui/button';
import Pagination from '../ui/pagination';
import DataTable from '../Common/DataTable';
import { useGetMyProfileQuery } from '@/redux/api/settingsApi';
import { useGetMyNotificationsQuery } from '@/redux/api/notificationApi';

const Notifications = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const { data } = useGetMyProfileQuery(undefined);
    const { data: notificationsData, isLoading } = useGetMyNotificationsQuery({ branchId: data?.result?.branchId, currentPage });

    const formattedData = notificationsData?.result?.result?.map((entry: any) => ({
        Id: entry?.id,
        Title: (
            <h1 className="text-[#2D2D2D] text-xs font-medium">
                {entry?.title || "N/A"}
            </h1>
        ),
        Content: (
            <p className="text-[#6B7280] text-xs max-w-xs truncate">
                {entry?.content || "N/A"}
            </p>
        ),
        "User Type": (
            <span className="text-xs font-medium">
                {entry?.userType || "N/A"}
            </span>
        ),
        Status: entry?.isRead ? (
            <div className="text-[#52C41A] text-xs bg-[#52C41A1A] rounded-lg flex justify-center w-fit px-2 py-1">
                Read
            </div>
        ) : (
            <div className="text-[#FAAD14] text-xs bg-[#FAAD141A] rounded-lg flex justify-center w-fit px-2 py-1">
                Unread
            </div>
        ),
        "Created At": (
            <span className="text-xs text-[#6B7280]">
                {new Date(entry?.createdAt).toLocaleString()}
            </span>
        ),
    }));

    return (
        <div className="bg-white rounded-lg p-5">
            <h1 className='text-[#2D2D2D] text-xl font-semibold'>Notification List</h1>

            <div>
                <DataTable
                    data={formattedData}
                    isLoading={isLoading}
                    currentPage={currentPage}
                />

                {
                    formattedData?.length ?
                        <div className='flex flex-col md:flex-row justify-between items-center gap-6 mt-8'>
                            <div className='text-base text-[#4A4A4A] flex items-center justify-start gap-2'>
                                <span>Showing</span>
                                <Button
                                    variant="default"
                                    size="icon"
                                    className="h-8 w-8 bg-[#F2F2F2] text-black rounded-md hover:bg-[#F2F2F2]"
                                >
                                    {formattedData?.length}
                                </Button>
                                <span>out of {notificationsData?.result?.meta?.total}</span>
                            </div>

                            <Pagination totalPage={notificationsData?.result?.meta?.totalPage} setCurrentPage={setCurrentPage} currentPage={currentPage} />
                        </div> :
                        <></>
                }
            </div>
        </div>
    );
};

export default Notifications;