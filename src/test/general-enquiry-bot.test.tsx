import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { GeneralEnquiryBot } from "@/components/legeseb/GeneralEnquiryBot";

afterEach(cleanup);

it("hands difficult questions to the owner-provided support email without submitting a ticket", () => {
  render(<GeneralEnquiryBot supportEmail="FLEXMONTECH@CONSULTANT.COM" />);
  fireEvent.click(screen.getByRole("button", { name: "Open enquiry chat" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Your general enquiry" }), { target: { value: "My account is broken" } });
  fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
  const href = screen.getByRole("link", { name: "Email support" }).getAttribute("href") ?? "";
  expect(href.startsWith("mailto:FLEXMONTECH@CONSULTANT.COM?")).toBe(true);
  expect(decodeURIComponent(href)).toContain("My account is broken");
});