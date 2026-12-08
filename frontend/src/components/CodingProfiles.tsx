import { CodeXml } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiLeetcode } from "react-icons/si";
import type { ProfileLink } from "../types/portfolio";
import { SkillBadge } from "./SkillBadge";

interface CodingProfilesProps {
  profiles: ProfileLink[];
}

function getProfileIcon(platform: string) {
  if (platform === "GitHub") return <SiGithub />;
  if (platform === "LinkedIn") return <FaLinkedin />;
  if (platform === "LeetCode") return <SiLeetcode />;
  return <CodeXml />;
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
          className="hero-profile-link"
          aria-label={`Open ${profile.platform} profile`}
        >
          <SkillBadge icon={getProfileIcon(profile.platform)} label={profile.platform} />
        </a>
      ))}
    </nav>
  );
}
