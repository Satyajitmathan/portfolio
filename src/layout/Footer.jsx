import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Download } from "lucide-react";


const socialLinks = [
  { icon: FaGithub, href: "https://github.com/Satyajitmathan", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/satyajit-mathan-0a2348295/", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://x.com/Satyaa147", label: "Twitter" },
];



export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
              <h2 className="text-xl font-bold tracking-tight">
                SM<span className="text-primary">.</span>
              </h2>

              <p className="mt-2 text-sm font-semibold bg-gradient-to-r from-primary to-blue-300 bg-clip-text text-transparent">
                Building Modern Web Experiences
              </p>

              <p className="text-xs text-muted-foreground mt-1">
                © {currentYear} Satyajit Mathan. All rights reserved.
              </p>

              <p className="text-xs text-muted-foreground mt-1">
              Built with <span className="text-primary">React.js</span> &{" "}
              <span className="text-primary">Tailwind CSS</span>
            </p>
          </div>

          {/* Links */}
          <div className="flex justify-center">
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-6 py-3 font-medium text-primary backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/25"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary hover:-translate-y-1 transition-all duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};