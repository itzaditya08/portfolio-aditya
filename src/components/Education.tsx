import Image from "next/image";
import { CalendarDays } from "lucide-react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent
} from "@/components/ui/card";

const education = [
    {
        degree: "B.Tech in Computer Engineering",
        institution: "Delhi Technological University",
        logo: "/dtu.png", 
        duration: "2022 - 2026",
        description:
            "Maintained an impressive CGPA of 8.93",
        link: "https://dtu.ac.in",
    },
];

export const Education = () => {
    return (
        <Card className="mt-6 bg-white/30 backdrop-filter backdrop-blur-2xl bg-opacity-20 border border-gray-100">
            <CardHeader>
                <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
                <ul className="space-y-8">
                    {education.map((e, i) => (
                        <li key={i} className="border-b last:border-b-0 pb-8 last:pb-0">
                            {/* Education Details */}
                            <div className="flex items-center space-x-4">
                                <Image
                                    src={e.logo}
                                    alt={e.institution}
                                    width={40}
                                    height={40}
                                    className="rounded-md border shadow-md object-cover"
                                />
                                <div>
                                    <h3 className="font-semibold">
                                        {e.degree}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {e.institution}
                                    </p>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2 flex items-center">
                                <CalendarDays className="size-3 mr-2" />
                                {e.duration}
                            </p>
                            <p className="text-sm mt-2">{e.description}</p>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
};
