"use client";

import { HomeIcon, InfoIcon, Layers3Icon } from "lucide-react";
import { FloatingNav } from "@/components/ui/FloatingNavbar";

const navItems = [
  { name: "Home", link: "/", icon: <HomeIcon size={18} /> },
  { name: "About", link: "/about", icon: <InfoIcon size={18} /> },
  { name: "Project", link: "/project", icon: <Layers3Icon size={18} /> },
];

export default function SiteNav() {
  return <FloatingNav navItems={navItems} />;
}
