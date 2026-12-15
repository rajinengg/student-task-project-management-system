
import { render, screen } from "@testing-library/react";
import AuthModal from "../components/AuthModal";

describe("Authentication Modal", () => {
  test("displays email and password fields", () => {
    render(
      <AuthModal
        onLogin={() => {}}
        onClose={() => {}}
      />
    );

    expect(
      screen.getByPlaceholderText(/email/i)
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(/password/i)
    ).toBeInTheDocument();
  });

  test("displays the login heading", () => {
    render(
      <AuthModal
        onLogin={() => {}}
        onClose={() => {}}
      />
    );

    expect(
      screen.getByText(/login/i)
    ).toBeInTheDocument();
  });
});
