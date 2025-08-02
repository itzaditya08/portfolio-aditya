import {
    Card,
    CardTitle,
    CardHeader,
    CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const courses = [
    "Data Structures & Algorithms",
    "Discrete Structures",
    "Object Oriented Programming",
    "Computer Organization & Architecture",
    "Operating System",
    "Database Management System",
    "Algorithm Design & Analysis",
    "Software Engineering",
    "Computer Networks"
];

export const Courses = () => {
    return (
        <Card className="mt-6 bg-white/30 backdrop-filter backdrop-blur-2xl bg-opacity-20 border border-gray-100">
            <CardHeader>
                <CardTitle>Courses</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {courses.map((c, i) => (
                        <Badge key={i} variant="secondary">
                            {c}
                        </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
