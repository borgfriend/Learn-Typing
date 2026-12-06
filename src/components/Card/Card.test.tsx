import { render } from "@testing-library/react";
import { expect, it } from "vite-plus/test";
import { Card } from "./Card";

it("renders a default button", () => {
  const { container } = render(<Card />);
  expect(container).toMatchSnapshot();
});
