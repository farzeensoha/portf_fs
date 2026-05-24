import { Linkedin, Mail } from "lucide-react";

export default function Footer({ profile }) {
  return (
    <footer
      className="border-t border-white/8 px-6 sm:px-12 lg:px-24 py-10 flex flex-col sm:flex-row justify-between items-center gap-4"
      data-testid="footer"
    >
      <p className="text-xs text-[#71717A] font-mono-tech">
        © {new Date().getFullYear()} {profile?.name || "Farzeen Soha"}. Crafted with intent.
      </p>
      <div className="flex items-center gap-5">
        <a
          href={profile?.linkedin || "#"}
          target="_blank"
          rel="noreferrer"
          className="text-[#A1A1AA] hover:text-[#7A907C] transition-colors"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${profile?.email || ""}`}
          className="text-[#A1A1AA] hover:text-[#7A907C] transition-colors"
        >
          <Mail className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
