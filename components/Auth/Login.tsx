/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { Label } from "../ui/label";
import { Button } from "../ui/button";

import Image from "next/image";
import preview from "@/assets/preview.png";
import { Eye, EyeOff } from "lucide-react";
import { ImSpinner3 } from "react-icons/im";

import Link from "next/link";
import { toast } from "sonner";
import Cookies from "js-cookie";

import { useDispatch } from "react-redux";
import { setUserToken } from "@/redux/features/authSlice";
import { useAdminLoginMutation } from "@/redux/api/authApi";

type LoginFormInputs = {
    email: string;
    password: string;
};

const Login = () => {
    const route = useRouter();
    const dispatch = useDispatch();
    const [showPassword, setShowPassword] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormInputs>();

    const [Login, { isLoading }] = useAdminLoginMutation();

    const onSubmit = async (body: LoginFormInputs) => {
        try {
            const response = await Login(body).unwrap();
            if (response?.success) {
                toast.success(response?.message);
                Cookies.set("token", response?.result?.accessToken);
                dispatch(setUserToken(response?.result?.accessToken));
                route.push("/");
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
                    <div className="text-start">
                        <h2 className="text-[32px] font-semibold text-[#2D2D2D]">Login</h2>
                        <p className="mt-3 text-[#636F85]">Let&apos;s login into your account first</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="lg:space-y-10 space-y-6">
                        {/* Email Address */}
                        <div className="relative mt-6 mb-2">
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

                        {/* Password */}
                        <div className="relative mt-6 mb-2">
                            <Label
                                htmlFor="password"
                                className="absolute -top-2 left-5 bg-white px-1 text-xs text-[#2D2D2D]"
                            >
                                Password
                            </Label>

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                className="w-full border border-[#D1D6DB] rounded-full bg-white px-5 py-3 text-[#636F85] text-base outline-none transition pr-12"
                                {...register("password", {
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
                        {errors.password && (
                            <p className="text-red-500 text-sm pl-2">
                                {errors.password.message}
                            </p>
                        )}

                        {/* Remember Me / Forgot Password */}
                        <div className="flex items-center justify-between mt-2">
                            <div></div>
                            <Link href="/forgot-password">
                                <Button
                                    type="button"
                                    className="text-[#C5219A] hover:underline font-medium cursor-pointer"
                                >
                                    Forgot Password
                                </Button>
                            </Link>
                        </div>

                        {/* Login Button */}
                        <Button
                            type="submit"
                            className="w-full h-12 bg-[#C5219A] hover:bg-[#C5219A80] text-white font-bold rounded-3xl transition-colors ease-in-out duration-500 cursor-pointer flex items-center justify-center gap-3"
                        >
                            {isLoading ?
                                <>Logging...<span className="animate-spin"><ImSpinner3 /></span></> :
                                "Login"
                            }
                        </Button>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-[#191919] font-medium text-sm text-center">©{new Date().getFullYear()} Home Health Staffing. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Login;