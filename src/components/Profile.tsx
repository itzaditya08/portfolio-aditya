import Link from "next/link";
import Image from "next/image";


import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaCode } from "react-icons/fa6";


import {
    Card,
    CardContent
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
const socials = [
    {
        name: "Github",
        link: "https://github.com/itzaditya08",
        icon: <FaGithub className="size-4" />
    },
    {
        name: "LinkedIn",
        link: "https://www.linkedin.com/in/aditya-m-0b00891a8/",
        icon: <FaLinkedin className="size-4" />
    },
    {
        name: "LeetCode",
        link: "https://leetcode.com/u/itz_aditya08",
        icon: <FaCode className="size-4" />
    },
    {
        name: "Gmail",
        link: "mailto:aditya081203@gmail.com",
        icon: <FaEnvelope className="size-4" />
    }
    // TODO: Add more socials here
]

export const Profile = () => {
    return (
        <Card className=" bg-background/10 backdrop-filter backdrop-blur-2xl bg-opacity-20 border border-gray-100 ">
            <CardContent className="pt-6">
                <div className="flex flex-col items-start gap-2 ">
                    <div className="flex flex-row md:flex-col items-center md:items-start w-full gap-4">
                        <Image
                            width={600}
                            height={600}
                            quality={100}
                            src="/adi1.png"
                            alt="Profile Picture"
                            className="rounded-full  size-12 md:w-full h-auto object-cover"
                        />
                        <div className="flex flex-col items-start justify-center">
                            <h1 className="font-bold md:mt-4 text-xl md:text-2xl">Aditya Maurya</h1>
                            <p className="text-sm md:text-base text-muted-foreground">
                                Software Developer
                            </p>
                        </div>
                    </div>
                    <Button className="mt-4 w-full" asChild>
                        <Link
                            target="_blank"
                            href="https://drive.google.com/file/d/1uOjl7JoWDlA5YPVjFRprG_IbP3hCEDFC/view"
                            className="font-semibold"
                        >
                            RESUME
                        </Link>
                        
                    </Button>
                    <div className="mt-4 flex flex-col space-y-2 border-t border-border pt-4 w-full">
                        {socials.map((s, i) => {
                            return (
                                <Link
                                    key={i}
                                    href={s.link}
                                    target="_blank"
                                    aria-label={`${s.name} Logo`}
                                    className="cursor-pointer flex items-center gap-2 group"
                                >
                                    {s.icon}
                                    <p className="text-sm text-muted-foreground group-hover:text-primary transition-color duration-200 ease-linear">
                                        {s.name}
                                    </p>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}