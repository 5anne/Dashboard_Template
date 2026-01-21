/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from 'react';

import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent } from '../ui/card';
import { ImageUploader } from './ImageUploader';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

import { toast } from 'sonner';
import Image from 'next/image';
import { Info } from 'lucide-react';
import user from '@/assets/no-img.jpg';
import { MdEdit } from 'react-icons/md';
import { PiSpinner } from 'react-icons/pi';
import { SyncLoader } from 'react-spinners';

import { useGetMyProfileQuery, useUpdateMyProfileMutation } from '@/redux/api/settingsApi';

interface ProfileData {
    username: string,
    email: string,
    phoneNumber: string,
    avatar: string,
    role: string,
    address: string,
}

const BasicSection = () => {
    const [active, setActive] = React.useState(false)
    const [profile, setProfile] = useState<ProfileData>({
        username: "",
        email: "",
        phoneNumber: "",
        avatar: "",
        role: "",
        address: "",
    })

    const { data, isLoading } = useGetMyProfileQuery(undefined);

    useEffect(() => {
        if (data?.result) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setProfile({
                username: data?.result?.fullName || "",
                email: data?.result?.email || "",
                phoneNumber: data?.result?.phone || "",
                avatar: data?.result?.profileImage || "",
                role: data?.result?.role || "",
                address: data?.result?.address || "",
            })
        }
    }, [data])

    const [updateMyProfile, { isLoading: isUpdating }] = useUpdateMyProfileMutation();

    const handleProfileChange = (key: keyof ProfileData, value: string) => {
        setProfile((prev) => ({ ...prev, [key]: value }))
    }
    const handleSubmit = async (e: React.ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const formData = new FormData();

            const body = {
                fullName: profile?.username,
                phone: profile?.phoneNumber,
                address: profile?.address,
            }

            formData.append("bodyData", JSON.stringify(body));

            const response = await updateMyProfile(formData).unwrap();
            if (response?.success) {
                toast.success(response?.message);
            }
        } catch (error) {
            toast.warning((error as any)?.data?.message || "Something went wrong");
        }
    }

    return (
        <div className="">
            <div className="flex items-center gap-2 border-b border-[#F6F6F6] pb-6 mb-6">
                <h1 className="text-lg font-medium text-[#30373D]">Profile Information</h1>
                <Tooltip>
                    <TooltipTrigger>
                        <Info className="h-4 w-4 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Update your profile information</p>
                    </TooltipContent>
                </Tooltip>
            </div>

            {
                isLoading ?
                    <div className="flex justify-center items-center gap-4">
                        <span className="text-[#C5219A]">Data is Loading</span>
                        <SyncLoader color='#C5219A' />
                    </div> :
                    <Card className='p-0 border-none shadow-none'>
                        <CardContent className='px-0'>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Photo Profile */}
                                <div className='flex items-center gap-10'>
                                    <div>
                                        <Label className="text-sm font-medium text-[#30373D] mb-3 block">Photo Profile</Label>
                                        <div className="relative w-24 h-24 border rounded-lg p-2">
                                            <Image
                                                src={profile.avatar || user}
                                                height={500}
                                                width={500}
                                                alt={profile.username}
                                                className='rounded-lg h-full w-full'
                                                priority
                                            />
                                            <Button
                                                type='button'
                                                onClick={() => setActive(true)}
                                                className="absolute bottom-0 right-0 rounded-br-sm bg-black/20 p-1.5 hover:bg-gray-50 transition-colors shadow-sm hover:text-black">
                                                <MdEdit size={16} />
                                            </Button>
                                        </div>
                                    </div>
                                    {active && <ImageUploader />}
                                </div>

                                {/* Full Name */}
                                <div>
                                    <Label htmlFor="full-name" className="text-sm font-medium text-[#30373D]">
                                        Full Name
                                    </Label>
                                    <Input
                                        id="full-name"
                                        type='text'
                                        value={profile.username}
                                        onChange={(e) => handleProfileChange("username", e.target.value)}
                                        className="mt-2 px-5 py-4"
                                    />
                                </div>

                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                                    {/* Email */}
                                    <div className='w-full'>
                                        <Label htmlFor="email" className="text-sm font-medium text-[#30373D]">
                                            Email
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            defaultValue={profile.email}
                                            className="mt-2 px-5 py-4"
                                            readOnly
                                        />
                                    </div>

                                    {/* Phone Number */}
                                    <div className='w-full'>
                                        <Label htmlFor="phoneNumber" className="text-sm font-medium text-[#30373D]">
                                            Phone Number
                                        </Label>
                                        <Input
                                            id="phoneNumber"
                                            type='tel'
                                            value={profile.phoneNumber}
                                            onChange={(e) => handleProfileChange("phoneNumber", e.target.value)}
                                            className="mt-2 px-5 py-4"
                                            readOnly
                                        />
                                    </div>
                                </div>

                                {/* Role */}
                                <div className='w-full'>
                                    <Label htmlFor="role" className="text-sm font-medium text-[#30373D]">
                                        Role
                                    </Label>
                                    <Input
                                        id="role"
                                        type="text"
                                        defaultValue={profile.role}
                                        className="mt-2 px-5 py-4"
                                        readOnly
                                    />
                                </div>

                                {/* Address */}
                                <div>
                                    <Label htmlFor="address" className="text-sm font-medium text-[#30373D]">
                                        Address
                                    </Label>
                                    <Textarea
                                        id="address"
                                        placeholder='Write about yourself...'
                                        value={profile.address}
                                        onChange={(e) => handleProfileChange("address", e.target.value)}
                                        rows={4}
                                        className="mt-2 min-h-20"
                                    />
                                </div>

                                {/* Submit */}
                                <div className="pt-4">
                                    <Button
                                        type="submit"
                                        className="w-fit bg-[#C5219A] hover:bg-[#C5219ACC] rounded-3xl"
                                    >
                                        {
                                            isUpdating ?
                                                <div className="flex justify-center items-center gap-2">
                                                    Updating...
                                                    <div className="animate-spin">
                                                        <PiSpinner size={16} />
                                                    </div>
                                                </div> :
                                                <span>Update Profile</span>
                                        }
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
            }
        </div>
    );
};

export default BasicSection;