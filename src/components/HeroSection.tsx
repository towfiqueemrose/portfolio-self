"use client";

import { resumeLink } from "@/lib/link";
import Image from "next/image";
import Link from "next/link";
import AnimatedText from "./AnimetedText";

const HeroSection = () => {
    return (
        <div className="container my-10 flex justify-center mx-auto">
            <div className="flex flex-wrap items-center">
                {/* Left Side */}
                <div className="w-full md:w-1/2">
                    <div className="w-full">
                        <h1 className="text-2xl text-center md:text-4xl lg:text-6xl font-extrabold text-white">
                            Hi!
                        </h1>

                        <h1 className="text-center text-lg md:text-4xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-600 font-Inter">
                            I&apos;m Towfique,
                        </h1>

                        <p className="text-lg text-center md:text-xl lg:text-2xl my-2 text-white">
                            a web developer with skills in
                        </p>
                        {/* 🔹 Animated Text */}
                        <div className="my-4">
                            <AnimatedText />
                        </div>

                        <p className="text-lg md:text-xl mt-20 lg:text-2xl my-6 text-white">
                            Building modern web applications while continuously learning and adapting to new technologies and industry standards.
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-evenly">
                        <a
                            href={resumeLink}
                            target="_blank"
                            className="bg-gradient-to-r text-base from-blue-500 via-purple-500 to-pink-600 rounded-full px-4 py-2 text-white font-extrabold"
                        >
                            Resume
                        </a>
                        <Link
                            href="/contact"
                            className="bg-gradient-to-r from-blue-500 text-base via-purple-500 to-pink-600 rounded-full px-4 py-2 text-white font-extrabold"
                        >
                            Contact
                        </Link>
                    </div>
                </div>

                {/* Right Side */}
                <div className="w-full md:w-1/2">
                    <div className="flex justify-end">
                        <Image src="/heroImage.svg" height={500} width={500} alt="Hero" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
