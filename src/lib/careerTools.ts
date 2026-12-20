import resCareer from "@/assets/res-career.jpg";
import resResume from "@/assets/res-resume.jpg";
import resInterview from "@/assets/res-interview.jpg";
import resSkills from "@/assets/res-skills.jpg";
import resLearning from "@/assets/res-learning.jpg";

export interface CareerTool {
  label: string;
  desc: string;
  href: string;
  image: string;
  tag?: string;
}

/** Shared by the Resources mega menu and the Career Resources & Tools page. */
export const careerTools: CareerTool[] = [
  { label: "Career Advice", desc: "Expert tips & industry insights", href: "/career-advice", image: resCareer, tag: "Popular" },
  { label: "Resume Builder", desc: "Create a standout resume in minutes", href: "/resume-builder", image: resResume, tag: "New" },
  { label: "Interview Prep", desc: "Ace your next interview", href: "/interview-prep", image: resInterview },
  { label: "Skills Assessment", desc: "Test your skills & get recommendations", href: "/skills-assessment", image: resSkills },
  { label: "Learning Resources", desc: "Where to learn new skills, free or paid", href: "/learning-paths", image: resLearning },
];
