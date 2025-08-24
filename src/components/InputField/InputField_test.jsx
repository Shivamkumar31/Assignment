import { render, screen, fireEvent } from "@testing-library/react";
import { InputField } from "./InputField";

describe("InputField", () => {
  test("renders with label", () => {
    render(<InputField label="Username" />);
    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  test("shows error message when invalid", () => {
    render(<InputField invalid errorMessage="Error!" />);
    expect(screen.getByText("Error!")).toBeInTheDocument();
  });

  test("calls onChange when typing", () => {
    const handleChange = jest.fn();
    render(<InputField onChange={handleChange} />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "test" },
    });
    expect(handleChange).toHaveBeenCalled();
  });
});
