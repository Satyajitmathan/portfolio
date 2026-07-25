const education = [
  {
    period: "2023 — 2025",
    degree: "Master of Computer Applications (MCA)",
    institute: "Veer Surendra Sai University of Technology, Burla",
    description:
      "Built a strong foundation in software development, data structures, databases, and modern web technologies while developing multiple full-stack web applications.",
    highlights: ["CGPA: 8.07", "MERN Stack", "React.js", "Projects"],
  },
  {
    period: "2020 — 2023",
    degree: "B.Sc. Computer Science",
    institute: "College of Basic Science and Humanities",
    description:
      "Learned programming fundamentals, object-oriented programming, operating systems, database management, and web development concepts.",
    highlights: ["CGPA: 8.51", "Java", "C/C++", "DBMS"],
  },
  {
    period: "2018 — 2020",
    degree: "Higher Secondary School",
    institute: "Shanti Institute of Management and Studies",
    description:
      "Completed higher secondary education with a strong academic record and developed an interest in computer science and technology.",
    highlights: ["83%", "Science"],
  },
  {
    period: "2018",
    degree: "Matriculation",
    institute: "PL Nodal Bidyapith",
    description:
      "Completed secondary education and built a strong academic foundation for future studies.",
    highlights: ["74.16%"],
  },
];

export const Education = () => {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Education
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Learning,
            <span className="font-serif italic font-normal text-white">
              {" "}
              Growing,
            </span>
            <br />
            Building.
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            My academic journey helped me build a strong foundation in computer
            science, software development, and problem-solving while preparing
            for a career in full-stack web development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          <div className="space-y-12">
            {education.map((item, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10" />

                {/* Timeline Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 hover:-translate-y-1">
                    <span className="text-sm text-primary font-medium">
                      {item.period}
                    </span>

                    <h3 className="text-xl font-semibold mt-2">
                      {item.degree}
                    </h3>

                    <p className="text-muted-foreground">
                      {item.institute}
                    </p>

                    <p className="text-sm text-muted-foreground mt-4">
                      {item.description}
                    </p>

                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {item.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground border border-border/50"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Open To Work
            <div className="relative grid md:grid-cols-2 gap-8 animate-fade-in">
              <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-green-500 rounded-full -translate-x-1/2 ring-4 ring-background z-10" />

              <div className="md:col-start-2 pl-8 md:pl-16">
                <div className="glass p-6 rounded-2xl border border-green-500/30 hover:border-green-500 transition-all duration-500 hover:-translate-y-1">
                  <span className="text-sm text-green-400 font-medium">
                    2026 →
                  </span>

                  <h3 className="text-xl font-semibold mt-2">
                    Open To Work
                  </h3>

                  <p className="text-muted-foreground">
                    Frontend / MERN Stack Developer
                  </p>

                  <p className="text-sm text-muted-foreground mt-4">
                    Looking for opportunities where I can contribute, learn,
                    and grow while building modern web applications.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-3 py-1 bg-surface text-xs rounded-full">
                      React.js
                    </span>
                    <span className="px-3 py-1 bg-surface text-xs rounded-full">
                      MERN Stack
                    </span>
                    <span className="px-3 py-1 bg-surface text-xs rounded-full">
                      Open to Work
                    </span>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};