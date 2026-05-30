import type { Metadata } from "next";
import ProjectShowcase from "@/components/project/ProjectShowcase";

export const metadata: Metadata = {
  title: "Project | Yousef Farahbakhsh",
  description: "Selected projects by Yousef Farahbakhsh.",
};

export default function ProjectPage() {
  return <ProjectShowcase />;
}
