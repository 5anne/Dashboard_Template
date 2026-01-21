/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { Label } from "../ui/label";
import { Button } from "../ui/button";

import { z } from "zod";
import { toast } from "sonner";

import Link from "next/link";
import Image from "next/image";
import preview from "@/assets/preview.png";

import { useForgotPasswordMutation } from "@/redux/api/authApi";

const ForgotPasswordSchema = z.object({
    email: z
        .string()
        .min(1, { message: "Email is required" })
        .email({ message: "Enter a valid email" }),
});

type ForgotPasswordData = z.infer<typeof ForgotPasswordSchema>;

export default function ForgotPassword() {
    const router = useRouter();

    const [forgotPas, { isLoading }] = useForgotPasswordMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ForgotPasswordData>({
        resolver: zodResolver(ForgotPasswordSchema),
    });

    const onSubmit = async (data: ForgotPasswordData) => {
        const body = {
            email: data?.email
        }

        try {
            const response = await forgotPas(body).unwrap();
            if (response?.success) {
                localStorage.setItem("email", data?.email);
                localStorage.setItem("otp", response?.result);
                toast.success(response?.message + "!" + " Your OTP " + "(" + response?.result + ")");
                reset();
                router.push("/otp");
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

            {/* Right Side */}
            <div className="max-w-lg m-auto w-full h-full">
                <div className="space-y-6 lg:space-y-10 my-4 lg:my-20 px-6 xl:px-0">
                    <div className="">
                        <h1 className="text-[32px] font-semibold text-start text-[#2D2D2D]">Forgot Password!</h1>

                        {/* Form */}
                        <form onSubmit={handleSubmit(onSubmit)} className="">
                            {/* Email Address */}
                            <div className="relative mt-8 mb-2">
                                <Label
                                    htmlFor="email"
                                    className="absolute -top-2 left-5 bg-white px-1 text-xs text-[#2D2D2D]"
                                >
                                    Email Address
                                </Label>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="example@gmail.com"
                                    className="w-full border border-[#D1D6DB] rounded-full bg-white px-5 py-3 text-[#636F85] text-base outline-none transition"
                                    {...register("email", {
                                        required: "Email address is required",
                                        pattern: {
                                            value:
                                                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                            message: "Enter a valid email address",
                                        },
                                    })}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-red-500 text-sm pl-2">
                                    {errors.email.message}
                                </p>
                            )}

                            {/* Remember password link */}
                            <div className="flex items-center justify-start font-medium text-xs sm:text-sm mt-4">
                                <span className="text-gray-600">Remember the password?</span>
                                <Link
                                    href="/login"
                                    className="ml-1 underline text-[#C5219A] font-inter hover:underline"
                                >
                                    Login
                                </Link>
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="w-full bg-[#C5219A] hover:bg-[#C5219A80] text-white font-bold rounded-3xl mt-10 flex justify-center items-center font-outfit text-[18px] py-2.5 cursor-pointer transition-colors duration-300 ease-in-out"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <span>Sending...</span>
                                ) : (
                                    <>
                                        Send Code
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>

                    {/* Footer */}
                    <p className="text-[#191919] font-medium text-sm text-center mt-20">©{new Date().getFullYear()} Home Health Staffing. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
}