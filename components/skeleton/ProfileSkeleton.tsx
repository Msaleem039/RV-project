'use client';
import React from 'react';

const ProfileSkeleton = () => (
    <div className="min-h-screen px-4 py-6 animate-pulse">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
            <div className="h-6 w-40 bg-gray-100 rounded" />
            <div className="h-8 w-32 bg-gray-100 rounded" />
        </div>
        {/* Profile Card */}
        <div className="bg-white border-primary-500 border-t-4 rounded-xl px-6 py-14 flex flex-col md:flex-row items-center md:items-start gap-6 my-6">
            <div className="relative">
                <div className="w-[6.25rem] h-[6.25rem] rounded-full bg-gray-100" />
            </div>
            <div className="flex-1 flex flex-col gap-4">
                <div className="h-6 w-32 bg-gray-100 rounded mb-2" />
                <div className="h-5 w-24 bg-gray-100 rounded" />
            </div>
            <div className="flex gap-6 mt-4 md:mt-0 md:ml-auto">
                <div className="w-8 h-8 bg-gray-100 rounded-full" />
                <div className="w-8 h-8 bg-gray-100 rounded-full" />
                <div className="w-8 h-8 bg-gray-100 rounded-full" />
            </div>
        </div>
        {/* Contact Info */}
        <div className="bg-white border-[#FFB547] border-l-4 rounded-xl p-6 mb-6">
            <div className="h-6 w-48 bg-gray-100 rounded mb-7" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 ml-4">
                <div className="h-5 w-40 bg-gray-100 rounded" />
                <div className="h-5 w-40 bg-gray-100 rounded" />
                <div className="h-5 w-40 bg-gray-100 rounded" />
                <div className="h-5 w-40 bg-gray-100 rounded" />
            </div>
        </div>
        {/* About & Skills */}
        <div className="bg-white border-[#FFB547] border-l-4 rounded-xl p-6 mb-6">
            <div className="h-6 w-32 bg-gray-100 rounded mb-4" />
            <div className="h-4 w-3/4 bg-gray-100 rounded mb-8 ml-4" />
            <div className="h-6 w-24 bg-gray-100 rounded mb-4" />
            <div className="flex flex-wrap gap-2 mb-4">
                <div className="h-6 w-16 bg-gray-100 rounded-md ml-4" />
                <div className="h-6 w-16 bg-gray-100 rounded-md ml-4" />
                <div className="h-6 w-16 bg-gray-100 rounded-md ml-4" />
            </div>
            <div className="h-6 w-32 bg-gray-100 rounded mt-4 mb-6" />
            <div className="flex flex-wrap gap-x-56 gap-y-5 ml-4">
                <div className="h-5 w-40 bg-gray-100 rounded" />
                <div className="h-5 w-40 bg-gray-100 rounded" />
                <div className="h-5 w-40 bg-gray-100 rounded" />
            </div>
        </div>
    </div>
);

export default ProfileSkeleton;