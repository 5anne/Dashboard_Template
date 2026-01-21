/* eslint-disable react-hooks/refs */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent } from "@/components/ui/dialog";

import z from "zod";
import { toast } from "sonner";
import Image from "next/image";
import { PiSpinner } from "react-icons/pi";
import { FiUploadCloud } from "react-icons/fi";

import { useGetMyProfileQuery } from "@/redux/api/settingsApi";
import { useUpdateProductCategoryMutation } from "@/redux/api/productCategoryApi";

export const updateProductCategorySchema = z.object({
    categoryName: z.string().optional(),
    image: z
        .any()
        .optional()
        .refine(
            (files) =>
                !files ||
                files.length === 0 ||
                files?.[0]?.type?.startsWith("image/"),
            "Only image files are allowed"
        ),
});


type UpdateProductCategoryFormValues = {
    categoryName?: string;
    image?: FileList;
};

const UpdateProductCategoryModal = ({ id, name, image }: { id: string; name: string; image: string }) => {
    const closeRef = useRef<HTMLButtonElement>(null);

    const { data: myProfile } = useGetMyProfileQuery(undefined);
    const [updateProductCategory, { isLoading }] =
        useUpdateProductCategoryMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        control,
    } = useForm<UpdateProductCategoryFormValues>({
        resolver: zodResolver(updateProductCategorySchema),
        defaultValues: {
            categoryName: name,
        },
    });

    const watchedImage = useWatch({ control, name: "image" })?.[0];
    const existingImage = image;

    useEffect(() => {
        reset({
            categoryName: name,
        });
    }, [name, reset]);

    const onSubmit = async (data: UpdateProductCategoryFormValues) => {
        const formData = new FormData();

        const payload = {
            name: data?.categoryName,
            branchId: myProfile?.result?.branchId,
        };

        formData.append("bodyData", JSON.stringify(payload));

        if (data.image?.length) {
            formData.append("file", data.image[0]);
        }

        try {
            const response = await updateProductCategory({ id, formData }).unwrap();
            toast.success(response?.message || "Category updated successfully");
            reset();
            closeRef.current?.click();
        } catch (error: any) {
            toast.warning(error?.data?.message || "Something went wrong");
        }
    };

    return (
        <DialogContent className="max-h-[80vh] overflow-y-auto">
            <DialogClose ref={closeRef} className="hidden" />

            <h2 className="text-[#2D2D2D] text-2xl font-semibold">
                Update Category
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Category Name */}
                <div>
                    <Label className="mb-2">Category Name</Label>
                    <Input {...register("categoryName")} />
                </div>

                {/* IMAGE PREVIEW */}
                {watchedImage && (
                    <Image
                        src={URL.createObjectURL(watchedImage)}
                        alt="Preview"
                        height={200}
                        width={200}
                        className="w-full max-h-64 object-cover rounded-lg border"
                        priority
                    />
                )}

                {!watchedImage && existingImage && (
                    <Image
                        src={existingImage}
                        alt="Preview"
                        width={400}
                        height={300}
                        className="w-full max-h-64 object-cover rounded-lg border"
                    />
                )}

                {/* IMAGE UPLOAD */}
                <div>
                    <Label className="mb-2">Upload Image</Label>

                    <label
                        htmlFor="image-upload"
                        className="border border-dashed rounded-xl flex flex-col items-center cursor-pointer space-y-3 p-6"
                    >
                        <Input
                            id="image-upload"
                            type="file"
                            accept="image/*"
                            {...register("image")}
                            className="hidden"
                        />

                        <FiUploadCloud size={32} />
                        <p className="font-medium">Drop image or browse</p>
                        <p className="text-xs text-muted-foreground">
                            JPG, PNG, WEBP · Max 5MB
                        </p>

                        <span className="bg-[#1F5D16] text-white rounded-3xl px-6 py-2">
                            Choose Image
                        </span>
                    </label>

                    {errors.image && (
                        <p className="text-red-500 text-xs mt-2">
                            {errors.image.message as string}
                        </p>
                    )}
                </div>

                {/* ACTIONS */}
                <div className="flex justify-end gap-3 pt-6">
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
                        className="px-6 py-2 bg-[#1F5D16] hover:bg-[#1F5D161A] hover:text-[#1F5D16] text-white rounded-3xl"
                    >
                        {
                            isLoading ?
                                <div className="flex justify-center items-center gap-2">
                                    Updating...
                                    <div className="animate-spin">
                                        <PiSpinner size={16} />
                                    </div>
                                </div> :
                                'Update'
                        }
                    </Button>
                </div>
            </form>
        </DialogContent>
    );
};

export default UpdateProductCategoryModal;
