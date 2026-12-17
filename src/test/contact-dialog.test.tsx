import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactDialog } from "@/components/site/contact-dialog";

describe("ContactDialog", () => {
  it("prepares a validated message with an email fallback", async () => {
    render(<ContactDialog open onOpenChange={() => {}} />);

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada Lovelace" } });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "ada@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Interested in SpaceBox-01" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Prepare Email" }));

    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("Your email draft is ready");
    const openEmail = screen.getByRole("link", { name: "Open Email App" });
    expect(openEmail).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:mohamednasser75689@gmail.com"),
    );
    expect(openEmail.getAttribute("href")).toContain("ada%40example.com");
  });
});
