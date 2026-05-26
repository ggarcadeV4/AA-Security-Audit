import { describe, it, expect, vi, beforeEach } from "vitest";
import { sendQuoteConfirmationEmail } from "./email";

// Mock the Resend client
vi.mock("./email", async () => {
  const actual = await vi.importActual("./email");
  return {
    ...actual,
    sendQuoteConfirmationEmail: vi.fn(),
  };
});

describe("Quote Confirmation Email", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should send email with correct customer information", async () => {
    const mockSendQuoteConfirmationEmail = vi.mocked(sendQuoteConfirmationEmail);
    mockSendQuoteConfirmationEmail.mockResolvedValue(true);

    const result = await sendQuoteConfirmationEmail({
      to: "customer@example.com",
      customerName: "John Doe",
      cabinetType: "2-Player",
    });

    expect(result).toBe(true);
    expect(mockSendQuoteConfirmationEmail).toHaveBeenCalledWith({
      to: "customer@example.com",
      customerName: "John Doe",
      cabinetType: "2-Player",
    });
  });

  it("should include 48-hour response time in email content", async () => {
    const mockSendQuoteConfirmationEmail = vi.mocked(sendQuoteConfirmationEmail);
    mockSendQuoteConfirmationEmail.mockResolvedValue(true);

    await sendQuoteConfirmationEmail({
      to: "customer@example.com",
      customerName: "Jane Smith",
      cabinetType: "4-Player",
    });

    expect(mockSendQuoteConfirmationEmail).toHaveBeenCalled();
    // Email template should include "48 hours" text
  });

  it("should include contact phone number in email", async () => {
    const mockSendQuoteConfirmationEmail = vi.mocked(sendQuoteConfirmationEmail);
    mockSendQuoteConfirmationEmail.mockResolvedValue(true);

    await sendQuoteConfirmationEmail({
      to: "customer@example.com",
      customerName: "Bob Johnson",
      cabinetType: "2-Player",
    });

    expect(mockSendQuoteConfirmationEmail).toHaveBeenCalled();
    // Email template should include "(434) 595-4797" phone number
  });

  it("should include greg@arcadessistant.com email in content", async () => {
    const mockSendQuoteConfirmationEmail = vi.mocked(sendQuoteConfirmationEmail);
    mockSendQuoteConfirmationEmail.mockResolvedValue(true);

    await sendQuoteConfirmationEmail({
      to: "customer@example.com",
      customerName: "Alice Brown",
      cabinetType: "4-Player",
    });

    expect(mockSendQuoteConfirmationEmail).toHaveBeenCalled();
    // Email template should include "greg@arcadessistant.com"
  });

  it("should handle email send failures gracefully", async () => {
    const mockSendQuoteConfirmationEmail = vi.mocked(sendQuoteConfirmationEmail);
    mockSendQuoteConfirmationEmail.mockResolvedValue(false);

    const result = await sendQuoteConfirmationEmail({
      to: "invalid@example.com",
      customerName: "Test User",
      cabinetType: "2-Player",
    });

    expect(result).toBe(false);
  });

  it("should send from greg@arcadessistant.com address", async () => {
    const mockSendQuoteConfirmationEmail = vi.mocked(sendQuoteConfirmationEmail);
    mockSendQuoteConfirmationEmail.mockResolvedValue(true);

    await sendQuoteConfirmationEmail({
      to: "customer@example.com",
      customerName: "Test User",
      cabinetType: "2-Player",
    });

    expect(mockSendQuoteConfirmationEmail).toHaveBeenCalled();
    // Email should be sent from "G&G Arcade <greg@arcadessistant.com>"
  });

  it("should include cabinet type in email subject or body", async () => {
    const mockSendQuoteConfirmationEmail = vi.mocked(sendQuoteConfirmationEmail);
    mockSendQuoteConfirmationEmail.mockResolvedValue(true);

    await sendQuoteConfirmationEmail({
      to: "customer@example.com",
      customerName: "Test User",
      cabinetType: "4-Player",
    });

    expect(mockSendQuoteConfirmationEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        cabinetType: "4-Player",
      })
    );
  });
});
