"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSignout } from "@/hooks/use-signout";
import {
    BookOpen,
    ChevronDownIcon,
    Home,
    LayoutDashboardIcon,
    LogOutIcon,
} from "lucide-react";
import Link from "next/link";

interface iAppProps {
    name: string;
    email: string;
    image: string;
}

export function UserDropdown({email, name, image}: iAppProps) {
    const handleSignOut = useSignout();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button variant="ghost" className="h-auto gap-1.5p-0 hover:bg-transparent" />
                }
            >
                <Avatar>
                    <AvatarImage src={image} alt="Profile Image" />
                    <AvatarFallback>{name[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <ChevronDownIcon size={16} className="opacity-60" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-48">
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex min-w-0 flex-col">
                        <span className="text-foreground truncate text-sm font-medium">
                            {name}
                        </span>
                        <span className="text-muted-foreground text-xs font-normal">
                            {email}
                        </span>
                    </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem render={<Link href="/" />}>
                        <Home size={16} className="opacity-60" aria-hidden="true" />
                        <span>Home</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href="/courses" />}>
                        <BookOpen size={16} className="opacity-60" aria-hidden="true" />
                        <span>Courses</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href="/dashboard" />}>
                        <LayoutDashboardIcon size={16} className="opacity-60" aria-hidden="true" />
                        <span>Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                        <LogOutIcon size={16} className="opacity-60" aria-hidden="true" />
                        <span>Logout</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
