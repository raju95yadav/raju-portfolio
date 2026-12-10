import { CodeXml } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiLeetcode } from "react-icons/si";
import type { ProfileLink } from "../types/portfolio";

interface CodingProfilesProps {
  profiles: ProfileLink[];
}

function getProfileIcon(platform: string) {
  if (platform === "GitHub") return <SiGithub size={19} aria-hidden="true" />;
  if (platform === "LinkedIn") return <FaLinkedin size={19} aria-hidden="true" />;
  if (platform === "LeetCode") return <SiLeetcode size={19} aria-hidden="true" />;
  return <CodeXml size={19} aria-hidden="true" />;
}

export function CodingProfiles({ profiles }: CodingProfilesProps) {
  return (
    <nav className="hero-section__socials" aria-label="Social profiles">
      {profiles.map((profile) => (
        <a
          key={profile.platform}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-icon-link"
          aria-label={`Open ${profile.platform} profile`}
          title={profile.platform}
        >
          {getProfileIcon(profile.platform)}
        </a>
      ))}
    </nav>
  );
}
