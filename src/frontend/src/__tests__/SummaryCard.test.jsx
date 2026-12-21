
import { render, screen } from "@testing-library/react";
import SummaryCard from "../components/SummaryCard";

describe("SummaryCard Component", () => {
  test("displays the card title and value", () => {
    render(
      <SummaryCard
        title="Total Tasks"
        value={12}
        description="All assigned tasks"
        icon="📋"
      />
    );

    expect(screen.getByText("Total Tasks")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(
      screen.getByText("All assigned tasks")
    ).toBeInTheDocument();
  });
});
