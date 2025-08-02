import Link from "next/link";
import { cn } from "@/lib/utils";

import { CircleCheckBig, ExternalLink } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { FaGithub } from "react-icons/fa";

export const projects = [
    {
        title: "DevHelperAI",
        description: [
            "DevHelperAI is a unified GenAI-based platform built to supercharge your software development workflow.",
            "From refactoring messy code to generating full-stack boilerplates and understanding complex project directories — DevHelperAI acts as your coding copilot.",
        ],
        tech: "GenAI",
        link: "https://github.com/itzaditya08/devhelper-ai",
        github: "https://github.com/itzaditya08/devhelper-ai",
    },
    {
        title: "Spotify Clone",
        description: [
            "Enjoy seamless playback of songs, organized by albums and artists.",
            "Engage with other users currently on the site through an integrated live chat feature, enhancing the social aspect of music discovery.",
            "Admins can easily upload new audio files and their corresponding artwork, manage song metadata and organize tracks into albums.",
        ],
        tech: "MERN",
        link: "https://github.com/itzaditya08/realtime-spotify-clone",
        github: "https://github.com/itzaditya08/realtime-spotify-clone",
    },
    {
        title: "AlgoWiz",
        description: [
            "AlgoWiz is an interactive web-based application that brings algorithms to life through dynamic visualizations, serving as an educational tool for learning fundamental computer science concepts.",
            "Allows users to explore a variety of algorithms with customizable inputs and intuitive playback controls to understand their inner workings and performance.",
        ],
        tech: "React",
        link: "https://github.com/itzaditya08/algowiz",
        github: "https://github.com/itzaditya08/algowiz",
    },
    {
        title: "StudyNotion",
        description: [
            "A MERN-stack-powered EdTech platform that provides a seamless user experience for Browse and purchasing online courses.",
            "Features a secure payment system and robust authentication and authorization measures for students and admins.",
        ],
        tech: "MERN",
        github: "https://github.com/itzaditya08/StudyNotion",
        link: "https://github.com/itzaditya08/StudyNotion",
    },
    {
        title: "Chatty",
        description: [
            "Built with the MERN stack and Socket.io, Chatty is a real-time messaging application with authentication and authorization powered by JWT",
            "Includes features like online user status and global state management with Zustand.",
        ],
        tech: "SocketIO",
        link: "https://github.com/itzaditya08/chatty",
        github: "https://github.com/itzaditya08/chatty",
    },
    {
        title: "MetaOdyssey",
        description: [
            "MetaOdyssey is an immersive webpage built with Next.js and Framer Motion, offering dynamic animations and seamless navigation.",
            "Designed for fast performance and responsive across devices, it delivers an engaging and intuitive user experience with cutting-edge web technologies.",
        ],
        tech: "Framer",
        link: "https://metaodyssey-adi.vercel.app/",
        github: "https://github.com/itzaditya08/MetaOdyssey",
    },
    {
        title: "Word Chain Game",
        description: [
            "The Word Chain Game is a delightful project that combines fun gameplay with practical coding concepts in React.",
            "We can explored how to create a fully functional word game that validates user input, manages turn-based logic, and provides an engaging user interface",
        ],
        tech: "React",
        link: "https://github.com/itzaditya08/word-chain",
        github: "https://github.com/itzaditya08/word-chain",
    },
    {
        title: "Resume Builder",
        description: [
            "Developed a user-friendly online resume builder, featuring diverse industry-specific templates, a PDF export option, and convenient dark mode.",
            "Enables easy creation and editing of professional resumes, including profile picture uploads",
        ],
        tech: "React",
        link: "https://github.com/itzaditya08/resume-builder",
        github: "https://github.com/itzaditya08/resume-builder",
    },
];

const techColors = {
    React: "bg-blue-500",
    GenAI: "bg-green-500",
    NextJS: "bg-purple-500",
    MERN: "bg-red-500",
    Framer:"bg-yellow-500",
    GSAP: "bg-orange-500",
    SocketIO:"bg-pink-500"
};

export const Projects = () => {
    return (
        <>
            <h2 className="text-xl font-bold mb-4">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {projects.map((p, i) => (
                    <Card
                        key={i}
                        className=" bg-white/30 backdrop-filter backdrop-blur-2xl bg-opacity-100 border border-gray-100 "
                    >
                        <CardContent className="pt-6 h-full">
                            <div className="flex flex-col h-full">
                                <div className="flex items-center justify-between">
                                    <Link
                                        href={p.link}
                                        rel="noopener noreferrer"
                                        className="font-semibold text-primary hover:underline"
                                    >
                                        {p.title}
                                    </Link>
                                    {p.github && (
                                        <Link
                                            href={p.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FaGithub className="inline-block cursor-pointer size-5 ml-2" />
                                        </Link>
                                    )}
                                </div>
                                <div className="text-sm text-muted-foreground mt-1 mb-4">
                                    <ul className="list-none pl-4 space-y-2 cursor-pointer">
                                        {p.description.map((item, index) => (
                                            <li key={index} className="p-1 relative group">
                                                <CircleCheckBig
                                                    className="absolute h-4 w-4 text-gray-400 transition-all duration-300 ease-in-out group-hover:text-green-500 group-hover:scale-110"
                                                />
                                                <span
                                                    className="peer ml-5 text-gray-600 transition-all duration-300 ease-in-out group-hover:text-black"
                                                >
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                                <div className="mt-auto flex items-center justify-between">
                                    <div className="flex relative gap-2">
                                        <div
                                            className={cn(
                                                "size-3 absolute inset-0 justify-center animate-ping items-center rounded-full",
                                                techColors[p.tech as keyof typeof techColors]
                                            )}
                                        />
                                        <div
                                            className={cn(
                                                "size-3 justify-center  items-center rounded-full",
                                                techColors[p.tech as keyof typeof techColors]
                                            )}
                                        />
                                        <span className="text-xs font-medium text-muted-foreground">
                                            {p.tech}
                                        </span>
                                    </div>
                                    <Link
                                        href={p.link}
                                        rel="noopener noreferrer"
                                        target="_blank"
                                        className="flex items-center gap-2 text-sm text-primary hover:underline"
                                    >
                                        View Project
                                        <ExternalLink className="inline-block size-3" />
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    );
};
