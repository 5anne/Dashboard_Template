/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Pagination from "@/components/ui/pagination";
import DataTable from "@/components/Common/DataTable";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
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
} from "@/components/ui/alert-dialog";

import { toast } from "sonner";
import Image from "next/image";
import { Search } from "lucide-react";
import { FaEdit } from "react-icons/fa";
import defaultImg from "@/assets/no-img.jpg";
import { RiDeleteBinLine } from "react-icons/ri";

import AddProductModal from "./AddProductModal";
import { useGetMyProfileQuery } from "@/redux/api/settingsApi";
import { useGetAllProductsQuery } from "@/redux/api/productApi";
import AddProductCategoryModal from "./ProductCategory/AddProductCategoryModal";
import UpdateProductCategoryModal from "./ProductCategory/UpdateProductCategoryModal";
import { useDeleteProductCategoryMutation, useGetAllProductCategoriesQuery } from "@/redux/api/productCategoryApi";

const getPriceRange = (variations: any[] = []) => {
    if (!variations.length) return "-";

    const prices = variations.map(v => v?.sellingPrice);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    return min === max ? `$${min}` : `$${min} - $${max}`;
};

const getTotalStock = (variations: any[] = []) =>
    variations.reduce((sum, v) => sum + (v?.availableQuantity || 0), 0);


const Product = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const { data } = useGetMyProfileQuery(undefined);
    const { data: allProductCategories } = useGetAllProductCategoriesQuery({ branchId: data?.result?.branchId });

    const [searchQuery, setSearchQuery] = useState("");
    const [searchTerm, setSearchTerm] = useState(allProductCategories?.result[0]?.name);
    const [productCategoryId, setProductCategoryId] = useState(allProductCategories?.result[0]?.id);

    const { data: allProducts, isLoading } = useGetAllProductsQuery({
        branchId: data?.result?.branchId, currentPage, searchTerm: searchQuery, category: searchTerm
    });

    const formattedData = allProducts?.result?.result?.map((product: any) => ({
        Id: product?.id,
        Product: (
            <div className="flex items-center gap-3">
                <Image
                    src={product?.images?.[0] || defaultImg}
                    alt={product?.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-md border object-cover"
                />
                <div>
                    <p className="text-xs font-medium text-[#2D2D2D]">
                        {product?.name}
                    </p>
                    <p className="text-[10px] text-gray-500">
                        {product?.tag}
                    </p>
                </div>
            </div>
        ),
        Category: product?.category?.name || "-",
        "Package Type": product?.packageType || "-",
        Price: getPriceRange(product?.productVariation),
        Stock: getTotalStock(product?.productVariation),
        Status: (
            <span
                className={`px-2 py-1 rounded text-[10px] font-medium ${product?.status
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                    }`}
            >
                {product?.status ? "Active" : "Inactive"}
            </span>
        ),
        Branch: product?.branch?.name || "-",
        "Created At": new Date(product?.createdAt).toLocaleDateString(),
    }));

    useEffect(() => {
        if (allProductCategories?.result?.length) {
            const timer = setTimeout(() => {
                setSearchTerm(allProductCategories?.result[0]?.name)
                setProductCategoryId(allProductCategories?.result[0]?.id)
            }, 0);
            return () => clearTimeout(timer);
        }
    }, [allProductCategories])

    const [DeleteProductCategory, { isLoading: isDeleting }] = useDeleteProductCategoryMutation();

    const handleDelete = async (id: string) => {
        try {
            const response = await DeleteProductCategory(id).unwrap();
            if (response?.success) {
                toast.success(response?.message);
            }
        } catch (error: any) {
            toast.error(error?.data?.message || "Something Went Wrong!")
        }
    }

    return (
        <div className="bg-white rounded-lg p-5">
            <div className="flex flex-wrap justify-between items-center gap-4">
                <h1 className='text-[#2D2D2D] text-xl font-semibold'>Products</h1>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center border border-[#eee3e3] rounded-2xl px-4 py-2 w-fit">
                        <Input
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="p-0 w-44 md:w-52 bg-white border-none shadow-none"
                        />
                        <div className="text-[#79767B]">
                            <Search className="h-4 w-4" />
                        </div>
                    </div>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button
                                type="submit"
                                className="w-fit bg-[#1F5D16] hover:bg-[#1F5D16CC] rounded-3xl"
                            >
                                + Add Product
                            </Button>
                        </DialogTrigger>
                        <AddProductModal />
                    </Dialog>
                </div>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4 my-2">
                <div className="flex items-center  border-[#1E6F2B] w-fit">
                    {allProductCategories?.result?.map((tab: any) => (
                        <div key={tab?.id} className="group">
                            <div className="flex justify-end items-center opacity-0 gap-1.5 mb-0.5 group-hover:opacity-100 transition duration-500  ease-in-out cursor-pointer">
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <button><FaEdit /></button>
                                    </DialogTrigger>
                                    <UpdateProductCategoryModal id={tab?.id} name={tab?.name} image={tab?.image} />
                                </Dialog>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <button><RiDeleteBinLine /></button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete the product category from the servers.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction
                                                onClick={() => handleDelete(tab?.id)}
                                                className="bg-[#FF4D4F] hover:bg-[#FF4D4F80]">
                                                {
                                                    isDeleting ?
                                                        "Continuing..." : "Continue"
                                                }
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                            <button
                                onClick={() => {
                                    setSearchTerm(tab?.name);
                                    setProductCategoryId(tab?.id);
                                    setCurrentPage(1);
                                }}
                                className={`px-2 md:px-4 py-1 md:py-1.5 text-xs md:text-sm border transition-all cursor-pointer 
                                    ${searchTerm === tab?.name ? "bg-[#1E6F2B] text-white border-[#1E6F2B]"
                                        : "bg-white text-[#6B7280] border-[#D1D5DB] hover:bg-gray-50"}`}>
                                {tab?.name}
                            </button>
                        </div>
                    ))}
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="text-[#636F85] bg-gray-100 hover:bg-transparent shadow-md">+ Add Category</Button>
                    </DialogTrigger>
                    <AddProductCategoryModal />
                </Dialog>
            </div>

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
                                <span>out of {allProducts?.result?.meta?.total}</span>
                            </div>
                            <Pagination totalPage={allProducts?.result?.meta?.totalPages} setCurrentPage={setCurrentPage} currentPage={currentPage} />
                        </div> : null
                }
            </div>
        </div>
    );
};

export default Product;