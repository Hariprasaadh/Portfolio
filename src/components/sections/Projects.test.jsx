import { render, screen } from "@testing-library/react";
import { Projects } from "./Projects";
import { projects } from "../../data/projects";

describe("Projects", () => {
  it("renders a card for every project", () => {
    render(<Projects />);
    for (const p of projects) {
      expect(screen.getByRole("heading", { name: p.title })).toBeInTheDocument();
    }
  });

  it("only shows a Live Demo link when the project has one", () => {
    render(<Projects />);
    expect(screen.getAllByText("Live Demo")).toHaveLength(
      projects.filter((p) => p.demoLink).length
    );
  });
});
