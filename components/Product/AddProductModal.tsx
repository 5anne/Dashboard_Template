/* eslint-disable react-hooks/refs */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import z from "zod";

import Image from "next/image";
import { PiSpinner } from "react-icons/pi";
import defaultImg from "@/assets/no-img.jpg";
import { FiUploadCloud, FiPlus, FiTrash } from "react-icons/fi";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent } from "@/components/ui/dialog";

import { useGetMyProfileQuery } from "@/redux/api/settingsApi";
import { useCreateProductMutation } from "@/redux/api/productApi";
import { useGetAllProductCategoriesQuery } from "@/redux/api/productCategoryApi";

const variationSchema = z.object({
    realPrice: z.number().min(0),
    sellingPrice: z.number().min(0),
    availableQuantity: z.number().min(0),
    minOrderQuantity: z.number().min(1),
    maxOrderQuantity: z.number().min(1),
    unit: z.string().min(1),
    weight: z.number().min(0),
});

const addProductSchema = z.object({
    name: z.string().min(1, "Product name is required"),
    tag: z.string().min(1, "Tag is required"),
    categoryId: z.string().min(1, "Category is required"),
    packageType: z.string().min(1, "Package type is required"),
    image: z.any().refine((f) => f?.length === 1, "Image is required"),
    productVariations: z.array(variationSchema).min(1),
});

type AddProductFormValues = z.infer<typeof addProductSchema>;

const AddProductModal = () => {
    const closeRef = React.useRef<HTMLButtonElement>(null);

    const { data: myProfile } = useGetMyProfileQuery(undefined);
    const { data: allProductCategories } = useGetAllProductCategoriesQuery({ branchId: myProfile?.result?.branchId });

    const [createProduct, { isLoading }] = useCreateProductMutation();

    const {
        reset,
        control,
        setValue,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AddProductFormValues>({
        resolver: zodResolver(addProductSchema),
        defaultValues: {
            productVariations: [
                {
                    realPrice: 0,
                    sellingPrice: 0,
                    availableQuantity: 0,
                    minOrderQuantity: 1,
                    maxOrderQuantity: 1,
                    unit: "KG",
                    weight: 0,
                },
            ],
        },
    });

    useEffect(() => {
        if (allProductCategories?.result?.length) {
            setValue("categoryId", allProductCategories.result[0].id);
        }
    }, [allProductCategories, setValue]);

    const { fields, append, remove } = useFieldArray({
        control,
        name: "productVariations",
    });

    const imageFile = useWatch({ control, name: "image" })?.[0];

    const onSubmit = async (formData: AddProductFormValues) => {
        const payload = {
            name: formData.name,
            tag: formData.tag,
            categoryId: formData.categoryId,
            branchId: myProfile?.result?.branchId,
            packageType: formData.packageType,
            productVariations: formData.productVariations,
        };

        const fd = new FormData();
        fd.append("bodyData", JSON.stringify(payload));
        fd.append("productImages", formData.image[0]);

        try {
            const res = await createProduct({ formData: fd }).unwrap();
            toast.success(res.message || "Product created successfully");
            reset();
            closeRef.current?.click();
        } catch (error: any) {
            toast.error(error?.data?.message || "Something went wrong");
        }
    };

    return (
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
            <DialogClose ref={closeRef} className="hidden" />

            <h2 className="text-2xl font-semibold mb-4">Add Product</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Product Info */}
                <div className="grid grid-cols-2 gap-4">
                    <FormInput
                        label="Product Name"
                        placeholder="e.g. Fresh Watermelon"
                        register={register("name")}
                        error={errors.name?.message}
                    />

                    <FormInput
                        label="Tag"
                        placeholder="e.g. Fruits"
                        register={register("tag")}
                        error={errors.tag?.message}
                    />

                    <div>
                        <Label className="text-[#30373D] text-sm font-medium mb-1.5">
                            Category
                        </Label>

                        <select
                            {...register("categoryId")}
                            className="w-full rounded-xl border border-[#CBD5E1] bg-background px-5 py-3.5 text-sm"
                        >
                            <option value="" disabled>
                                Select category
                            </option>

                            {allProductCategories?.result?.map((category: any) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        {errors.categoryId && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.categoryId.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label className="text-[#30373D] text-sm font-medium mb-1.5">
                            Package Type
                        </Label>

                        <select
                            {...register("packageType")}
                            className="w-full rounded-xl border border-[#CBD5E1] bg-background px-5 py-3.5 text-sm"
                        >
                            <option value="" disabled>
                                e.g. Bulk / Packet
                            </option>
                            <option value="Bulk">Bulk</option>
                            <option value="Mini">Mini</option>
                        </select>

                        {errors.packageType && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.packageType?.message}
                            </p>
                        )}
                    </div>
                </div>

                {/* Image */}
                {imageFile && (
                    <Image
                        src={imageFile ? URL.createObjectURL(imageFile) : defaultImg}
                        alt="Product Preview"
                        width={300}
                        height={200}
                        className="w-full max-h-60 object-cover rounded-lg border"
                    />
                )}

                <div>
                    <Label>Product Image</Label>
                    <label className="border border-dashed rounded-xl p-6 flex flex-col items-center cursor-pointer mt-2">
                        <Input type="file" accept="image/*" {...register("image")} className="hidden" />
                        <FiUploadCloud size={30} />
                        <p className="text-sm">Upload Image</p>
                    </label>
                    {errors.image && <p className="text-xs text-red-500 mt-1">{errors.image.message as string}</p>}
                </div>

                {/* Variations */}
                <div>
                    <h3 className="font-semibold mb-2">Product Variations</h3>

                    {fields.map((field, index) => (
                        <div key={field.id} className="border rounded-lg p-6 mb-3 relative">
                            <button
                                type="button"
                                onClick={() => remove(index)}
                                className="absolute top-2 right-2 text-red-500"
                            >
                                <FiTrash />
                            </button>

                            <div className="grid grid-cols-2 gap-3">
                                <select
                                    {...register(`productVariations.${index}.unit`)}
                                    className="w-full rounded-xl border border-[#CBD5E1] bg-background px-5 py-3.5 text-sm"
                                >
                                    <option value="" disabled>
                                        Unit (KG / Box)
                                    </option>
                                    <option value="KG">KG</option>
                                    <option value="Box">Box</option>
                                    <option value="Punnet">Punnet</option>
                                    <option value="Tray">Tray</option>
                                </select>

                                <Input
                                    type="number"
                                    {...register(`productVariations.${index}.weight`, { valueAsNumber: true })}
                                    placeholder="Weight"
                                />

                                <Input
                                    type="number"
                                    {...register(`productVariations.${index}.realPrice`, { valueAsNumber: true })}
                                    placeholder="Real Price"
                                />

                                <Input
                                    type="number"
                                    {...register(`productVariations.${index}.sellingPrice`, { valueAsNumber: true })}
                                    placeholder="Selling Price"
                                />

                                <Input
                                    type="number"
                                    {...register(`productVariations.${index}.availableQuantity`, { valueAsNumber: true })}
                                    placeholder="Available Stock"
                                />

                                <Input
                                    type="number"
                                    {...register(`productVariations.${index}.minOrderQuantity`, { valueAsNumber: true })}
                                    placeholder="Min Order Qty"
                                />

                                <Input
                                    type="number"
                                    {...register(`productVariations.${index}.maxOrderQuantity`, { valueAsNumber: true })}
                                    placeholder="Max Order Qty"
                                />
                            </div>
                        </div>
                    ))}

                    <Button type="button" variant="outline" onClick={() => append(fields[0])}>
                        <span className="mr-2"><FiPlus /></span> Add Variation
                    </Button>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => closeRef.current?.click()}
                        className="border-[#1F5D16] text-[#1F5D16] rounded-3xl"
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="px-6 py-2 bg-[#1F5D16] text-white hover:bg-[#1F5D161A] hover:text-[#1F5D16] rounded-3xl"
                    >
                        {
                            isLoading ?
                                <div className="flex justify-center items-center gap-2">
                                    Saving...
                                    <div className="animate-spin">
                                        <PiSpinner size={16} />
                                    </div>
                                </div> :
                                'Save'
                        }
                    </Button>
                </div>
            </form>
        </DialogContent>
    );
};

export default AddProductModal;

const FormInput = ({
    label,
    register,
    error,
    placeholder,
    type = "text",
}: any) => (
    <div>
        <Label className="text-[#30373D] text-sm font-medium mb-1.5">
            {label}
        </Label>

        <Input
            type={type}
            placeholder={placeholder}
            {...register}
        />

        {error && (
            <p className="text-xs text-red-500 mt-1">
                {error}
            </p>
        )}
    </div>
);