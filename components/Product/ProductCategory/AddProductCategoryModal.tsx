/* eslint-disable react-hooks/refs */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { DialogClose, DialogContent } from '@/components/ui/dialog';

import z from 'zod';
import { toast } from 'sonner';
import Image from 'next/image';
import { PiSpinner } from 'react-icons/pi';
import { FiUploadCloud } from 'react-icons/fi';

import { useGetMyProfileQuery } from '@/redux/api/settingsApi';
import { useCreateProductCategoryMutation } from '@/redux/api/productCategoryApi';

export const addProductCategorySchema = z
    .object({
        categoryName: z.string().min(1, 'Category Name is required'),
        image: z
            .any()
            .refine((files) => files?.length === 1, "Image is required")
            .refine(
                (files) => files?.[0]?.type?.startsWith("image/"),
                "Only image files are allowed"
            )
    })

type AddProductCategoryFormValues = z.infer<typeof addProductCategorySchema>;

const AddProductCategoryModal = () => {
    const closeRef = React.useRef<HTMLButtonElement>(null);

    const { data: myProfile } = useGetMyProfileQuery(undefined);
    const [createProductCategory, { isLoading: isCreating }] = useCreateProductCategoryMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        control
    } = useForm<AddProductCategoryFormValues>({
        resolver: zodResolver(addProductCategorySchema),
        defaultValues: {
            categoryName: '',
        },
    });

    const imageFile = useWatch({ control, name: "image" })?.[0];

    const onSubmit = async (data: AddProductCategoryFormValues) => {
        const formData = new FormData();

        const payload = {
            name: data?.categoryName,
            branchId: myProfile?.result?.branchId
        };

        formData.append("bodyData", JSON.stringify(payload));
        formData.append("file", data.image[0]);

        try {
            const response = await createProductCategory(formData).unwrap();
            if (response.success) {
                toast.success(response.message || 'Category created successfully');
                reset();
                closeRef.current?.click();
            }
        } catch (error) {
            toast.warning((error as any)?.data?.message || 'Something went wrong');
        }
    };

    return (
        <DialogContent className='max-h-[80vh] overflow-y-auto'>
            <DialogClose ref={closeRef} className='hidden' />

            <h2 className="text-[#2D2D2D] text-2xl font-semibold">Add Category</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Category Name */}
                <div>
                    <Label className="mb-3">Category Name</Label>
                    <Input
                        type="text"
                        placeholder="Enter your tournament title"
                        {...register('categoryName', { required: 'Category Name is required' })}
                        className=""
                    />
                    {errors.categoryName && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.categoryName.message}
                        </p>
                    )}
                </div>

                {/* Image Preview */}
                {imageFile && (
                    <Image
                        src={URL.createObjectURL(imageFile)}
                        alt="Preview"
                        height={200}
                        width={200}
                        className="w-full max-h-64 object-cover rounded-lg border"
                        priority
                    />
                )}

                {/* Image Upload */}
                <div>
                    <Label className="mb-3">Upload Image</Label>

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

                {/* Actions */}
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
                        disabled={isCreating}
                        className="px-6 py-2 bg-[#1F5D16] text-white hover:bg-[#1F5D161A] hover:text-[#1F5D16] rounded-3xl"
                    >
                        {
                            isCreating ?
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

export default AddProductCategoryModal;