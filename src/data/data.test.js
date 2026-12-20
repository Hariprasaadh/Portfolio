import { projects } from "./projects";
import { experiences } from "./experiences";
import { education } from "./education";
import { techStack } from "./techStack";
import { skillCards } from "./skillCards";

describe("static content", () => {
  it("projects have the fields ProjectCard needs and unique titles", () => {
    for (const p of projects) {
      expect(p.title && p.description && p.imgUrl && p.githubLink).toBeTruthy();
      expect(p.githubLink).toMatch(/^https:\/\//);
      expect(Array.isArray(p.tags)).toBe(true);
    }
    expect(new Set(projects.map((p) => p.title)).size).toBe(projects.length);
  });

  it("skill levels are percentages", () => {
    for (const s of skillCards) expect(s.level).toBeGreaterThanOrEqual(0);
    for (const s of skillCards) expect(s.level).toBeLessThanOrEqual(100);
  });

  it("every tech-stack group lists named skills with icons", () => {
    for (const group of techStack) {
      expect(group.title).toBeTruthy();
      for (const item of group.skills) expect(item.name && item.image).toBeTruthy();
    }
  });

  it("experience and education are non-empty", () => {
    expect(experiences.length).toBeGreaterThan(0);
    expect(education.length).toBeGreaterThan(0);
  });
});
