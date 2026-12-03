import "@testing-library/jest-dom";

import { fireEvent, render, screen } from "@testing-library/react";

import VisibilityControl from "./VisibilityControl";

describe("VisibilityControl component", () => {
  it("renders the component", () => {
    const { container } = render(<VisibilityControl>children</VisibilityControl>);

    expect(container).toMatchSnapshot();
  });

  it("hide the children when printing", () => {
    render(<VisibilityControl>children</VisibilityControl>);

    const visibilityControl = screen.getByTestId("visibility-control");

    fireEvent.click(visibilityControl.childNodes[0]);

    expect(visibilityControl).toHaveClass(
      "opacity-50 line-through print:hidden"
    );
  });
});
