import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaPython,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiJsonwebtokens,
  SiSocketdotio,
  SiMongodb,
  SiMysql,
  SiPostman,
//   SiVisualstudiocode,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
const frontend = [
  { name: "React.js", icon: FaReact },
//   { name: "JavaScript", icon: SiJavascript },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Bootstrap", icon: SiBootstrap },
];

const backend = [
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express.js", icon: SiExpress },
  { name: "REST API", icon: null },
  { name: "JWT", icon: SiJsonwebtokens },
  { name: "Socket.IO", icon: SiSocketdotio },
];

const languages = [
{ name: "JavaScript", icon: SiJavascript },
  { name: "Java", icon: FaJava },
  { name: "Python", icon: FaPython },
  { name: "C / C++", icon: null },
];

const tools = [
  { name: "MongoDB", icon: SiMongodb },
  { name: "MySQL", icon: SiMysql },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "VS Code", icon: VscVscode },
  { name: "Postman", icon: SiPostman },
];

const SkillCard = ({ title, skills }) => {
  return (
    <div
      className="
      rounded-3xl
      border
      border-slate-700
      bg-card
      backdrop-blur-xl
      p-8
      transition-all
      duration-300
      hover:border-primary
      hover:-translate-y-2
      hover:shadow-[0_0_35px_rgba(59,130,246,.25)]
      "
    >
      <h3 className="text-2xl font-semibold text-center text-white mb-8">
        {title}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div
              key={skill.name}
              className="
              flex
              items-center
              justify-center
              gap-2
              rounded-full
              border
              border-slate-700
              py-3
              px-4
              hover:border-primary
              hover:bg-primary/5
              transition-all
              "
            >
              {Icon ? (
                <Icon className="text-xl text-primary" />
              ) : (
                <span className="text-primary text-sm">●</span>
              )}

              <span className="text-sm text-slate-300">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Skill = () => {
  return (
    <section
      id="skill"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-primary/10 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* Heading */}

        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mb-4">
            My Expertise
          </span>

          <h2 className="text-4xl md:text-5xl font-bold">
            Technical{" "}
            <span className="text-primary glow-text">
              Skills
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto leading-8">
            Technologies and tools I use to build responsive,
            scalable and modern web applications.
          </p>
        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-2 gap-8">

          <SkillCard
            title="Frontend Development"
            skills={frontend}
          />

          <SkillCard
            title="Backend Development"
            skills={backend}
          />

          <SkillCard
            title="Programming Languages"
            skills={languages}
          />

          <SkillCard
            title="Tools & Database"
            skills={tools}
          />

        </div>

      </div>
    </section>
  );
};