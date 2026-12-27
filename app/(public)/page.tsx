import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    BarChart3,
    BookOpen,
    CheckCircle2,
    Gamepad2,
    Sparkles,
    Users,
} from "lucide-react";
import Link from "next/link";
import { HeroAuthButton } from "./_components/HeroAuthButton";

interface FeatureProps {
    title: string;
    description: string;
    icon: React.ElementType;
}

const features: FeatureProps[] = [
    {
        title: "Comprehensive Courses",
        description:
            "Access a wide range of carefully curated courses designed by industry experts.",
        icon: BookOpen,
    },
    {
        title: "Interactive Learning",
        description:
            "Engage with interactive content, quizzes, and assignments to enhance your learning experience.",
        icon: Gamepad2,
    },
    {
        title: "Progress Tracking",
        description:
            "Monitor your progress and achievements with detailed analytics and personalized dashboards.",
        icon: BarChart3,
    },
    {
        title: "Community Support",
        description:
            "Join a vibrant community of learners and instructors to collaborate and share knowledge.",
        icon: Users,
    },
];

const highlights = [
    "Lifetime access to purchased courses",
    "Learn at your own pace on any device",
    "Certificate of completion",
];

export default function Home() {
    return (
        <div className="relative">
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 h-168 w-full bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[4rem_4rem] opacity-40 mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
            />
            {/* Hero */}
            <section className="relative pt-20 pb-20 md:pt-28 md:pb-24">
                <div className="flex flex-col items-center text-center space-y-6 max-w-5xl mx-auto">
                    <Badge
                        variant="outline"
                        className="px-5 py-3 text-xs font-medium gap-2 bg-background/80 backdrop-blur-sm  border-border/80 text-muted-foreground"
                    >
                        <Sparkles className="size-3.5 text-primary" />
                        The future of online education
                    </Badge>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance mt-10">
                        Elevate your{" "}
                        <span className="text-primary">Learning</span>{" "}
                        Experience
                    </h1>

                    <p className="max-w-2xl text-base sm:text-lg text-muted-foreground text-balance leading-relaxed">
                        Discover a new way to learn with our modern, interactive
                        learning management system. Access high-quality courses
                        anytime, anywhere.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 w-full sm:w-auto">
                        <Link
                            href="/courses"
                            className={buttonVariants({
                                size: "lg",
                                className: "w-full sm:w-auto min-w-40 cursor-pointer",
                            })}
                        >
                            Explore Courses
                        </Link>
                        <HeroAuthButton />
                    </div>

                    {/* Trust highlights */}
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-xs sm:text-sm text-muted-foreground">
                        {highlights.map((item) => (
                            <div key={item} className="flex items-center gap-1.5">
                                <CheckCircle2 className="size-4 text-primary shrink-0" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Divider line */}
            <div className="border-t border-border/60" />

            {/* Features Section */}
            <section className="relative py-20">
                <div className="mb-12 text-center space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        Everything you need to succeed
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
                        Built for modern learners — structured courses, interactive
                        practice, and clear progress.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <Card
                                key={feature.title}
                                className="group relative h-full overflow-hidden border-border/60 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                            >
                                {/* Top gradient accent line on hover */}
                                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                {/* Subtle corner glow on hover */}
                                <div className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <CardHeader className="relative pb-3">
                                    <div className="mb-4 flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-linear-to-br from-primary/15 to-primary/5 text-primary shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-primary/40">
                                        <Icon className="size-5" />
                                    </div>
                                    <CardTitle className="text-base font-semibold tracking-tight">
                                        {feature.title}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent className="relative flex-1">
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        {feature.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}