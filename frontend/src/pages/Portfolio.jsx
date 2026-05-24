import { useEffect, useState } from "react";
import { api } from "../services/api";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Timeline from "../components/Timeline";
import AudienceGallery from "../components/AudienceGallery";
import Certifications from "../components/Certifications";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Portfolio() {
  const [data, setData] = useState({
    profile: null,
    heroImages: [],
    experiences: [],
    education: [],
    events: [],
    certifications: [],
    projects: [],
    skills: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [profile, heroImages, experiences, education, events, certifications, projects, skills] =
          await Promise.all([
            api.getProfile(),
            api.list("hero-images"),
            api.list("experiences"),
            api.list("education"),
            api.list("events"),
            api.list("certifications"),
            api.list("projects"),
            api.list("skills"),
          ]);
        setData({
          profile,
          heroImages,
          experiences,
          education,
          events,
          certifications,
          projects,
          skills,
        });
      } catch (e) {
        console.error("Failed to load portfolio data", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0C] flex items-center justify-center">
        <div className="font-serif-display text-2xl text-[#9EB2A2] animate-pulse">Farzeen Soha</div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0C] text-[#F4F4F5] min-h-screen">
      <Navbar name={data.profile?.name} />
      <Hero profile={data.profile} images={data.heroImages} />
      <Timeline experiences={data.experiences} education={data.education} />
      <AudienceGallery events={data.events} />
      <Certifications items={data.certifications} />
      <Projects items={data.projects} />
      <Skills items={data.skills} />
      <Contact profile={data.profile} />
      <Footer profile={data.profile} />
    </div>
  );
}
