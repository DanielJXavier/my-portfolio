import "@testing-library/jest-dom";

import { render, screen } from "@testing-library/react";

import TimelineItem from "./TimelineItem";

describe("TimelineItem component", () => {
  it("renders the item content and color", () => {
    render(
      <TimelineItem
        imageSrc="/images/sample.jpg"
        imageAlt="Sample image"
        title="Sample title"
        lineColor="before:from-red-500 before:via-red-500"
        testId="timeline-item"
      >
        <p>Sample details</p>
      </TimelineItem>
    );

    expect(screen.getByTestId("timeline-item")).toHaveClass(
      "before:from-red-500",
      "before:via-red-500",
    );

    expect(
      screen.getByRole("img", { name: "Sample image" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Sample title" }),
    ).toBeInTheDocument();

    expect(screen.getByText("Sample details")).toBeInTheDocument();
  });

  it("highlights a black logo", () => {
    render(
      <TimelineItem
        imageSrc="/images/sample.jpg"
        imageAlt="Sample image"
        title="Sample title"
        lineColor="before:from-red-500 before:via-red-500"
        hasBlackLogo
        testId="timeline-item"
      >
        <p>Sample details</p>
      </TimelineItem>
    );

    expect(screen.getByRole("img", { name: "Sample image" })).toHaveClass(
      "border-2",
      "border-secondary",
    );
  });
});
