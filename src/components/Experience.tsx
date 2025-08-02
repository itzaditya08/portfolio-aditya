"use client";

import Image from "next/image";

import { CalendarDays } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const job = {
    role: "Development Intern", 
    company: "SEO India Higher Up", 
    logo: "/company.png", 
    duration: "June, 2025 - July, 2025",
};

export const Experience = () => {
    return (
        <>
            <h2 className="text-xl font-bold mb-4">Experience</h2>
            <Card>
                <CardContent className="pt-6">
                    <ul className="space-y-8">
                        <li className="border-b last:border-b-0 pb-8 last:pb-0">
                            {/* Job Details */}
                            <div className="flex items-center space-x-4">
                                <Image
                                    src={job.logo}
                                    alt={job.company}
                                    width={40}
                                    height={40}
                                    className="rounded-md border shadow-md object-cover"
                                />
                                <div>
                                    <h3 className="font-semibold">
                                        {job.role}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {job.company}
                                    </p>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2 flex items-center">
                                <CalendarDays className="size-3 mr-2"/>
                                {job.duration}
                            </p>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </>
    );
};