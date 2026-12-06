import { render } from "@testing-library/react";
import { expect, it } from "vite-plus/test";
import { NavBar } from "./NavBar";

it("renders a default button", () => {
  const { container } = render(<NavBar />);
  expect(container).toMatchSnapshot();
});
