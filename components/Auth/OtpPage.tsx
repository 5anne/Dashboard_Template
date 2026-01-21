/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "../ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

import { z } from "zod";
import Link from "next/link";
import { toast } from "sonner";

import Image from "next/image";
import preview from "@/assets/preview.png";
import { PiSpinner } from "react-icons/pi";

import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store/store";
import { setUserToken } from "@/redux/features/authSlice";
import { useVerifyOTPMutation } from "@/redux/api/authApi";

const otpSchema = z.object({
    otp: z
        .string()
        ?.length(4, "OTP must be exactly 4 digits")
        .regex(/^[0-9]+$/, "OTP must contain only numbers"),
});

type OTPFormData = z.infer<typeof otpSchema>;

export default function OtpPage() {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const getEmail = localStorage.getItem("email");

    const [otpUser, { isLoading }] = useVerifyOTPMutation();

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<OTPFormData>({
        resolver: zodResolver(otpSchema),
    });

    const onSubmit = async (data: OTPFormData) => {
        try {
            const body = {
                email: getEmail,
                otp: data?.otp
            }
            const response = await otpUser(body).unwrap();
            if (response.success) {
                toast.success(response?.message);
                dispatch(setUserToken(response?.result?.forgetToken));
                router.push("/reset-password");
                reset();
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
            <div className="max-w-lg m-auto w-full h-full">
                <div className="space-y-6 lg:space-y-10 my-4 lg:my-20 px-6 xl:px-0">
                    {/* Success Icon */}
                    <div className="space-y-4">
                        <h1 className="text-[32px] text-start font-semibold text-[#2D2D2D]">Verification code</h1>
                        <p className="text-start text-sm text-slate-600 ">We have sent a verification code to your
                            <span className="text-[#C5219A] hover:underline cursor-pointer"> {getEmail}</span>
                        </p>
                    </div>

                    {/* OTP Input Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="flex justify-center">
                            <Controller
                                name="otp"
                                control={control}
                                render={({ field }) => (
                                    <InputOTP {...field} maxLength={6}>
                                        <InputOTPGroup className="flex gap-6">
                                            {[...Array(4)].map((_, index) => (
                                                <InputOTPSlot
                                                    key={index}
                                                    index={index}
                                                    className="md:h-14 md:w-[55.67px] h-10 w-10 rounded-xl border border-[#98A2B3]"
                                                />
                                            ))}
                                        </InputOTPGroup>
                                    </InputOTP>
                                )}
                            />
                        </div>

                        {/* OTP Error Message */}
                        {errors.otp && (
                            <p className="text-center text-sm text-red-500">
                                {errors?.otp?.message}
                            </p>
                        )}

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 bg-[#C5219A] hover:bg-[#C5219A80] text-white font-bold rounded-3xl transition-colors ease-in-out duration-500 cursor-pointer flex items-center justify-center gap-3"
                        >
                            {isLoading ? (
                                <div className="flex justify-center items-center gap-2">
                                    Verifing...
                                    <div className="animate-spin">
                                        <PiSpinner className="h-4 w-4" />
                                    </div>
                                </div>
                            ) : (
                                <span>Verify</span>
                            )}
                        </Button>

                        <div className="text-center">
                            <p className="text-slate-600">Don&apos;t receive the code?</p>
                            <Link href={"/forgot-password"} className="text-[#C5219A] hover:underline">
                                Resent
                            </Link>
                        </div>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-[#191919] font-medium text-sm text-center">©{new Date().getFullYear()} Home Health Staffing. All rights reserved.</p>
            </div>
        </div>
    );
}