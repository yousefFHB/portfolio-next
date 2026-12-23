"use client";

import { HomeIcon, InfoIcon, Layers3Icon } from "lucide-react";
import { FloatingNav } from "@/components/ui/FloatingNavbar";

const navItems = [
  { name: "خانه", link: "/", icon: <HomeIcon size={18} /> },
  { name: "درباره من", link: "/about", icon: <InfoIcon size={18} /> },
  { name: "پروژه‌ها", link: "/project", icon: <Layers3Icon size={18} /> },
];

export default function SiteNav() {
  return <FloatingNav  navItems={navItems} />;
}
