import { render, screen } from "@testing-library/react";
import { ErrorBoundary } from "./ErrorBoundary";

const Boom = () => {
  throw new Error("chunk failed");
};

describe("ErrorBoundary", () => {
  it("renders children normally", () => {
    render(<ErrorBoundary>ok</ErrorBoundary>);
    expect(screen.getByText("ok")).toBeInTheDocument();
  });

  it("swallows a crashing child instead of blanking the page", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(
      <>
        <p>sibling</p>
        <ErrorBoundary>
          <Boom />
        </ErrorBoundary>
      </>
    );
    expect(screen.getByText("sibling")).toBeInTheDocument();
    expect(container.querySelector("p + *")).toBeNull();
  });
});
