
import { render, screen } from "@testing-library/react";
import Dashboard from "../components/Dashboard";

describe("Dashboard Component", () => {
  test("renders the dashboard task summary", () => {
    render(<Dashboard />);

    expect(
      screen.getByText(/total tasks/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/completed/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/pending/i)
    ).toBeInTheDocument();
  });

  test("displays the upcoming tasks section", () => {
    render(<Dashboard />);

    expect(
      screen.getByText(/upcoming tasks/i)
    ).toBeInTheDocument();
  });
});
