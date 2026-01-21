/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { DialogContent } from "@/components/ui/dialog";
import { useGetProductDetailsQuery } from "@/redux/api/productApi";
import defaultImg from "@/assets/no-img.jpg";

const InfoItem = ({ label, value }: { label: string; value?: any }) => (
    <div>
        <p className="text-[11px] text-gray-500">{label}</p>
        <p className="text-sm text-[#2D2D2D]">{value || "-"}</p>
    </div>
);

const TableHead = ({ children }: { children: React.ReactNode }) => (
    <th className="text-left px-3 py-2 font-medium text-gray-600">
        {children}
    </th>
);

const TableCell = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <td className={`px-3 py-2 ${className || ""}`}>{children}</td>
);

const ViewProductDetailsModal = ({ id }: { id: string }) => {
    const { data, isLoading } = useGetProductDetailsQuery({ productId: id });

    const product = data?.result;

    if (isLoading) {
        return (
            <DialogContent className="max-w-3xl">
                <p className="text-sm text-gray-500">Loading product details...</p>
            </DialogContent>
        );
    }

    if (!product) {
        return (
            <DialogContent className="max-w-3xl">
                <p className="text-sm text-red-500">Product not found</p>
            </DialogContent>
        );
    }

    return (
        <DialogContent className="max-w-4xl">
            {/* Header */}
            <div className="flex gap-4">
                <Image
                    src={product?.images?.[0] || defaultImg}
                    alt={product?.name || "Product image"}
                    width={120}
                    height={120}
                    className="w-28 h-28 rounded-md border object-cover"
                />

                <div className="flex-1">
                    <h2 className="text-lg font-semibold text-[#2D2D2D]">
                        {product?.name || "N/A"}
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        Tag: {product?.tag || "-"}
                    </p>

                    <span
                        className={`inline-block mt-2 px-3 py-1 rounded text-xs font-medium ${product?.status
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                            }`}
                    >
                        {product?.status ? "Active" : "Inactive"}
                    </span>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t my-4" />

            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4 text-sm">
                <InfoItem label="Category" value={product?.category?.name} />
                <InfoItem label="Package Type" value={product?.packageType} />
                <InfoItem label="Branch" value={product?.branch?.name} />
                <InfoItem
                    label="Created At"
                    value={new Date(product?.createdAt).toLocaleDateString()}
                />
            </div>

            {/* Variations */}
            <div className="mt-6">
                <h3 className="text-sm font-semibold mb-2">Product Variations</h3>

                <div className="overflow-x-auto border rounded-md">
                    <table className="w-full text-xs">
                        <thead className="bg-gray-100">
                            <tr>
                                <TableHead>Unit</TableHead>
                                <TableHead>Weight</TableHead>
                                <TableHead>Real Price</TableHead>
                                <TableHead>Selling Price</TableHead>
                                <TableHead>Available Qty</TableHead>
                                <TableHead>Min Order</TableHead>
                                <TableHead>Max Order</TableHead>
                            </tr>
                        </thead>

                        <tbody>
                            {product?.productVariation?.length ? (
                                product.productVariation.map((v: any) => (
                                    <tr key={v.id} className="border-t">
                                        <TableCell>{v?.unit || "-"}</TableCell>
                                        <TableCell>{v?.weight ?? "-"}</TableCell>
                                        <TableCell>${v?.realPrice ?? "-"}</TableCell>
                                        <TableCell className="font-medium">
                                            ${v?.sellingPrice ?? "-"}
                                        </TableCell>
                                        <TableCell>{v?.availableQuantity ?? "-"}</TableCell>
                                        <TableCell>{v?.minOrderQuantity ?? "-"}</TableCell>
                                        <TableCell>{v?.maxOrderQuantity ?? "-"}</TableCell>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="text-center py-4 text-gray-500">
                                        No variations found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Branch Info */}
            <div className="mt-6">
                <h3 className="text-sm font-semibold mb-2">Branch Information</h3>

                <div className="grid grid-cols-2 gap-4 text-sm">
                    <InfoItem label="Location" value={product?.branch?.location} />
                    <InfoItem
                        label="Open Status"
                        value={product?.branch?.isOpen ? "Open" : "Closed"}
                    />
                    <InfoItem
                        label="Opening Time"
                        value={product?.branch?.openingTime}
                    />
                    <InfoItem
                        label="Closing Time"
                        value={product?.branch?.closingTime}
                    />
                </div>
            </div>
        </DialogContent>
    );
};

export default ViewProductDetailsModal;