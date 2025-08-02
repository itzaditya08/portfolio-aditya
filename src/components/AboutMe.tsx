import {
    Card,
    CardTitle,
    CardHeader,
    CardContent
} from "@/components/ui/card";

export const AboutMe = () => {
    return (
        <Card className="mb-6 bg-white/30 backdrop-filter backdrop-blur-2xl bg-opacity-100 border border-gray-100 ">
            <CardHeader>
                <CardTitle>About Me</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Hi, I’m Aditya. A B.Tech Computer Engineering student at Delhi Technological University, with a strong foundation in full-stack development and computer science fundamentals. 
                </p>
                <ul className="text-muted-foreground list-disc list-inside">
                    <li>Built projects like DevHelperAI, AlgoWiz, StudyNotion.</li>
                    <li>Proficient in using technologies like MERN, GenAI, and DSA.</li>
                    <li>Good Understanding of High Level Design(HLD) Concepts</li>
                    <li>Passionate about learning and problem-solving.</li>
                </ul>
            </CardContent>
        </Card>
    )
}