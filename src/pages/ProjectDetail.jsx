import ProjectPage from "@/components/ProjectPage";
import { projects } from "@/data/projects";
import { useParams } from "react-router-dom";

export default function ProjectDetail() {
  const { slug } = useParams();

  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : projects[0];
  const nextProject = projects[(index + 1) % projects.length];

  return <ProjectPage project={project} nextProject={nextProject} />;
}
