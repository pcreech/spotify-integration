import { jest } from "@jest/globals";

jest.mock("@/firebot/context", () => ({
  logger: {
    info: jest.fn(),
    debug: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  },
  chatFeedAlert: jest.fn(),
  eventManager: {
    triggerEvent: jest.fn(),
  },
}));
