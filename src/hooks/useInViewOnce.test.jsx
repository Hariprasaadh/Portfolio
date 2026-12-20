import { act, render, screen } from "@testing-library/react";
import { useInViewOnce } from "./useInViewOnce";

let callback;
const disconnect = vi.fn();

beforeEach(() => {
  disconnect.mockClear();
  globalThis.IntersectionObserver = class {
    constructor(cb) {
      callback = cb;
    }
    observe() {}
    disconnect = disconnect;
  };
});

const Probe = () => {
  const visible = useInViewOnce("probe");
  return <div id="probe">{visible ? "visible" : "hidden"}</div>;
};

describe("useInViewOnce", () => {
  it("flips to visible once the element intersects, then stops observing", () => {
    render(<Probe />);
    expect(screen.getByText("hidden")).toBeInTheDocument();

    act(() => callback([{ isIntersecting: true }]));

    expect(screen.getByText("visible")).toBeInTheDocument();
    expect(disconnect).toHaveBeenCalled();
  });

  it("stays hidden while the element is off screen", () => {
    render(<Probe />);
    act(() => callback([{ isIntersecting: false }]));
    expect(screen.getByText("hidden")).toBeInTheDocument();
  });
});
