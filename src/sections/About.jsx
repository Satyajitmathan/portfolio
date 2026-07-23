import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing readable, scalable and maintainable code following best practices.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description: "Enjoy collaborating with teams, sharing ideas and building projects together.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Passionate about solving real-world problems through creative and efficient solutions.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building modern web
              <span className="font-serif italic font-normal text-white">
                {" "}
                applications with passion.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                 I'm an MCA graduate and MERN Stack Developer with a strong passion for
                 building responsive, scalable, and user-friendly web applications. I enjoy
                 transforming ideas into real-world solutions through clean and efficient
                 code.
              </p>
              <p>
                My primary expertise lies in React.js, JavaScript, Node.js, Express.js,
                MongoDB, and Tailwind CSS.I also have working knowledge of Java, Python, C, C++, and MySQL, enabling me to build well-rounded software solutions across different technologies. I have built multiple full-stack and frontend
                projects, including a real-time chat application, RecipeHub, and a GitHub
                Profile Finder.
              </p>
              <p>
                 I'm continuously learning modern technologies, improving my problem-solving
                 skills, and looking for opportunities where I can contribute, learn, and
                 grow as a software developer.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to build impactful web applications, write clean and maintainable code, and continuously grow as a full-stack developer while solving real-world problems."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};