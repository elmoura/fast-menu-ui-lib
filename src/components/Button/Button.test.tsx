import { render, screen } from "@testing-library/react";

import { Button } from ".";

describe("Button", () => {
  it("renders children", () => {
    render(<Button type="primary">Salvar</Button>);
    expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument();
  });
});
