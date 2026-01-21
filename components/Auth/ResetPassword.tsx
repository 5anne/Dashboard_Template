/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';

import { Label } from '../ui/label';
import { Button } from '../ui/button';

import Image from 'next/image';
import preview from "@/assets/preview.png";
import { PiSpinner } from 'react-icons/pi';
import { Eye, EyeOff } from 'lucide-react';

import { z } from 'zod';
import { toast } from 'sonner';

import { useResetPasswordMutation } from '@/redux/api/authApi';

const resetPasswordSchema = z
    .object({
        newPassword: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[0-9]/, "Password must include a number"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords must match",
        path: ["confirmPassword"],
    });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();
    const [resetPass, { isLoading }] = useResetPasswordMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(resetPasswordSchema),
        mode: "onSubmit",
    });

    const onSubmit = async (data: ResetPasswordFormData) => {
        try {
            const body = {
                newPassword: data?.newPassword,
            };
            const response = await resetPass(body).unwrap();
            if (response?.success) {
                toast.success(response?.message);
                localStorage.removeItem("email");
                localStorage.removeItem("otp");
                router.push("/login");
            }
            else {
                if (typeof response?.error === 'object' && response?.error !== null) {
                    if ('data' in response?.error && response.error.data) {
                        toast.error((response.error.data as { message?: string })?.message || "An unknown error occurred.");
                    } else if ('message' in response?.error) {
                        toast.error(response.error.message);
                    } else {
                        toast.error("An unknown error occurred.");
                    }
                }
            }
        } catch (error) {
            toast.error((error as any)?.data?.message || "Something went wrong!")
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-[#FFD7F3]">
                <Image
                    src={preview}
                    alt="Preview"
                    height={100}
                    width={400}
                    className="w-fit h-auto m-auto"
                    priority
                />
            </div>

            {/* Right Side  */}
            <div className='max-w-lg m-auto w-full h-full'>
                <div className="space-y-6 lg:space-y-10 my-4 lg:my-20 px-6 xl:px-0">
                    <div className="text-start">
                        <h1 className="text-[32px] font-semibold text-[#2D2D2D]">Input the new password</h1>
                        <p className="mt-3 text-[#636F85]">Enter a different password than the previous one</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="lg:space-y-10 space-y-6">
                        {/* New Password Field */}
                        <div className="relative mt-6 mb-2">
                            <Label
                                htmlFor="new-password"
                                className="absolute -top-2 left-5 bg-white px-1 text-xs text-[#2D2D2D]"
                            >
                                New Password
                            </Label>

                            <input
                                id="new-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="********"
                                className="w-full border border-[#D1D6DB] rounded-full bg-white px-5 py-3 text-[#636F85] text-base outline-none transition pr-12"
                                {...register("newPassword", {
                                    required: "Password is required",
                                })}
                            />
                            <Button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-3 text-gray-500"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </Button>
                        </div>
                        {errors?.newPassword && (
                            <p className="text-red-500 text-sm">
                                {errors.newPassword.message}
                            </p>
                        )}

                        {/* Confirm Password Field */}
                        <div className="relative mt-6 mb-2">
                            <Label
                                htmlFor="confirm-password"
                                className="absolute -top-2 left-5 bg-white px-1 text-xs text-[#2D2D2D]"
                            >
                                Confirm Password
                            </Label>

                            <input
                                id="confirm-password"
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="********"
                                className="w-full border border-[#D1D6DB] rounded-full bg-white px-5 py-3 text-[#636F85] text-base outline-none transition pr-12"
                                {...register("confirmPassword", {
                                    required: "Password is required",
                                })}
                            />
                            <Button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-3 text-gray-500"
                            >
                                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </Button>
                        </div>
                        {errors?.confirmPassword && (
                            <p className="text-red-500 text-sm">
                                {errors.confirmPassword.message}
                            </p>
                        )}

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="w-full bg-[#C5219A] hover:bg-[#C5219A80] text-white font-bold rounded-3xl mt-10 flex justify-center items-center font-outfit text-[18px] py-2.5 cursor-pointer transition-colors duration-300 ease-in-out"
                        >
                            {isLoading ? (
                                <div className="flex justify-center items-center gap-2">
                                    Reseting...
                                    <div className="animate-spin">
                                        <PiSpinner className="h-4 w-4" />
                                    </div>
                                </div>
                            ) : (
                                <span>Reset Password</span>
                            )}
                        </Button>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-[#191919] font-medium text-sm text-center">©{new Date().getFullYear()} Home Health Staffing. All rights reserved.</p>
            </div>
        </div>
    );
};

export default ResetPassword;