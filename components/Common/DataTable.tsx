/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';

import { Button } from '../ui/button';
import { Dialog, DialogTrigger } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import {
  AlertDialog,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogTrigger,
  AlertDialogDescription
} from '../ui/alert-dialog';

import { Eye } from 'lucide-react';
import { FaEdit } from 'react-icons/fa';
import { PiSpinner } from 'react-icons/pi';
import { SyncLoader } from "react-spinners";
import { TfiFaceSad } from 'react-icons/tfi';
import { RiDeleteBin6Line } from 'react-icons/ri';

import { toast } from 'sonner';

import { useDeleteUserMutation } from '@/redux/api/accessApi';
import { useDeleteBranchMutation } from '@/redux/api/branchApi';
import { useDeleteProductMutation } from '@/redux/api/productApi';
import { useDeleteIncentivesMutation } from '@/redux/api/incentivesApi';
import { useDeleteCartValueMutation } from '@/redux/api/minCartValueApi';
import { useDeleteHandalingChargeMutation } from '@/redux/api/handlingChargesApi';

const DataTable = (
  {
    title,
    data,
    isButton,
    isButtonTwo,
    ButtonText,
    ButtonTextTwo,
    icon,
    iconTwo,
    sort,
    currentPage,
    willSearch,
    isLoading,
    value
  }: {
    title?: string,
    data: any,
    isButton?: boolean,
    isButtonTwo?: boolean,
    ButtonText?: string,
    ButtonTextTwo?: string,
    icon?: React.ReactNode,
    iconTwo?: React.ReactNode
    sort?: React.ReactNode,
    currentPage?: number,
    willSearch?: boolean,
    isLoading?: boolean,
    value?: string,
  }) => {
  const pathname = usePathname();
  const [selectedId, setSelectedId] = useState('');

  const [DeleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
  const [DeleteUser, { isLoading: isUserDeleting }] = useDeleteUserMutation();
  const [DeleteCartValue, { isLoading: isCartDeleting }] = useDeleteCartValueMutation();
  const [DeleteHandlingCharges, { isLoading: isChargeDeleting }] = useDeleteHandalingChargeMutation();
  const [DeleteIncentives, { isLoading: isIncentivesDeleting }] = useDeleteIncentivesMutation();
  const [DeleteBranch, { isLoading: isBranchDeleting }] = useDeleteBranchMutation();

  const handleDelete = async (id: string) => {
    try {
      if (pathname === "/owner/tools" && value === "Access") {
        const response = await DeleteUser(id).unwrap();
        if (response?.success) {
          toast.success(response?.message);
        }
      }
      else if (pathname === "/owner/tools" && value === "CartValue") {
        const response = await DeleteCartValue(id).unwrap();
        if (response?.success) {
          toast.success(response?.message);
        }
      }
      else if (pathname === "/owner/tools" && value === "HandlingCharges") {
        const response = await DeleteHandlingCharges(id).unwrap();
        if (response?.success) {
          toast.success(response?.message);
        }
      }
      else if (pathname === "/owner/tools" && value === "Incentives") {
        const response = await DeleteIncentives(id).unwrap();
        if (response?.success) {
          toast.success(response?.message);
        }
      }
      else if (pathname === "/owner/tools" && value === "Branch") {
        const response = await DeleteBranch(id).unwrap();
        if (response?.success) {
          toast.success(response?.message);
        }
      }
      else {
        const response = await DeleteProduct({ productId: id }).unwrap();
        if (response?.success) {
          toast.success(response?.message);
        }
      }
    } catch (err) {
      toast.warning((err as any)?.data?.message || "Something went wrong");
    }
  }

  return (
    <div>
      <div className="md:flex justify-between items-center mb-6">
        {/* Left - Title */}
        <h1 className="text-xl md:text-2xl font-semibold">{title}</h1>

        {/* Right - Sort + Button */}
        <div className="md:flex items-center gap-3 ml-auto">
          <div className='mt-4 md:mt-0'>
            {sort}
          </div>
          <div className='mt-4 md:mt-0'>
            {willSearch}
          </div>
          {isButton && (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  className="flex justify-center items-center rounded-lg gap-1 px-4 py-2 transition-colors ease-in-out duration-500 cursor-pointer bg-[#C5219A] hover:bg-[#C5219A80] text-white"
                >
                  {icon}
                  {ButtonText}
                </Button>
              </DialogTrigger>
            </Dialog>
          )}
          {isButtonTwo && (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  className="flex justify-center items-center rounded-lg gap-1 px-4 py-2 transition-colors ease-in-out duration-500 cursor-pointer bg-[#C5219A] hover:bg-[#C5219A80] text-white mt-4 md:mt-0"
                >
                  {iconTwo}
                  {ButtonTextTwo}
                </Button>
              </DialogTrigger>
            </Dialog>
          )}
        </div>
      </div>

      {
        isLoading ?
          <div className="flex justify-center items-center gap-4 my-10">
            <span className="text-[#C5219A]">Table Data is Loading</span>
            <SyncLoader color='#C5219A' />
          </div> :
          !data?.length ?
            <div className="flex flex-col justify-center items-center gap-4 my-10">
              <TfiFaceSad size={45} color='#C5219A' />
              <span className="text-[#C5219A]">No data found!</span>
            </div> :
            <Table className='bg-white'>
              <TableHeader>
                <TableRow className='bg-[#C5219A1A]'>
                  <TableHead className="text-[#4A4A4A] font-semibold text-sm">SL</TableHead>
                  {
                    data?.length > 0 &&
                    Object.keys(data[0])?.map((key, index) => (
                      <TableHead key={index} className="text-[#4A4A4A] font-semibold text-sm">
                        {
                          key !== 'Id' &&
                          key.split('_').map((header, idx) => (
                            <span key={idx}>{header} </span>
                          ))
                        }
                      </TableHead>
                    ))
                  }
                  {
                    (pathname !== '/' && pathname !== '/super/wallet' && pathname !== '/super/sales' && pathname !== '/super/dashboard' && pathname !== '/owner/sales-report' && pathname !== '/owner/dashboard' && pathname !== '/owner/highest-selling-products' && pathname !== '/owner/profit-loss-calculation' && pathname !== '/admin/dispatch-product' && pathname !== '/notifications') && (
                      <TableHead className="text-[#4A4A4A] font-semibold text-sm">Action</TableHead>
                    )
                  }
                </TableRow>
              </TableHeader>
              <TableBody>
                {
                  data?.map((singleData: any, index: number) => (
                    <TableRow
                      key={index}
                      className="hover:bg-gray-100 text-[#5C5C5C]"
                    >
                      <TableCell className="text-sm">{(index + 1) + (((currentPage ?? 1) - 1) * 10)}</TableCell>
                      {
                        Object.entries(singleData).map(([key, value]: any, idx: number) => (
                          <TableCell key={idx} className="text-sm">
                            {
                              key === 'Id' ?
                                <></> : <span>{value}</span>
                            }
                          </TableCell>
                        ))
                      }
                      {
                        (pathname !== '/' && pathname !== '/super/wallet' && pathname !== '/super/sales' && pathname !== '/super/dashboard' && pathname !== '/owner/sales-report' && pathname !== '/owner/dashboard' && pathname !== '/owner/highest-selling-products' && pathname !== '/owner/profit-loss-calculation' && pathname !== '/admin/dispatch-product' && pathname !== '/notifications') &&
                        (<TableCell className='flex items-center gap-2'>
                          {
                            pathname !== "/owner/tools" &&
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button onClick={() => setSelectedId(singleData?.Id)} className="bg-[#C5219A33] hover:bg-[#C5219A26] text-[#C5219A] transition-colors ease-in-out duration-200 cursor-pointer">
                                  <span className="sr-only">View details</span>
                                  <Eye className="h-6 w-6" />
                                </Button>
                              </DialogTrigger>
                              {
                                selectedId === singleData?.Id &&
                                (
                                  <></>
                                )
                              }
                            </Dialog>
                          }
                          {
                            (pathname === '/super/customer-list' || pathname === '/super/products' || pathname === "/owner/tools") &&
                            (<>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button onClick={() => setSelectedId(singleData?.Id)} className="bg-[#0972DF33] hover:bg-[#0972DF26] text-[#0972DF] transition-colors ease-in-out duration-200 cursor-pointer">
                                    <span className="sr-only">Update</span>
                                    <FaEdit size={24} />
                                  </Button>
                                </DialogTrigger>
                                {
                                  selectedId === singleData?.Id &&
                                  (
                                    <></>
                                  )
                                }
                              </Dialog>
                              {
                                pathname !== '/super/customer-list' &&
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button
                                      className="bg-[#FE4D4F33] hover:bg-[#FE4D4F26] text-[#FE4D4F] transition-colors ease-in-out duration-200 cursor-pointer">
                                      <span className="sr-only">Delete</span>
                                      {
                                        (selectedId === singleData?.Id && (isDeleting || isUserDeleting || isCartDeleting || isChargeDeleting || isIncentivesDeleting || isBranchDeleting)) ?
                                          <div className="animate-spin">
                                            <PiSpinner size={16} />
                                          </div> :
                                          <RiDeleteBin6Line size={24} />
                                      }
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the {singleData.Name ?? 'item'}.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction
                                        className="bg-red-600 text-white hover:bg-red-700"
                                        onClick={() => {
                                          setSelectedId(singleData?.Id)
                                          handleDelete(singleData?.Id)
                                        }}
                                      >
                                        Yes, Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              }
                            </>)
                          }
                        </TableCell>)
                      }
                    </TableRow>
                  ))
                }
              </TableBody>
            </Table>
      }
    </div>
  );
};

export default DataTable;