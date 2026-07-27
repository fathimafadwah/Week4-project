import { createRouter } from "./router.js";
import { getCurrentPath } from "./utils/dom.js";

jest.mock("./utils/dom.js", () => ({
  getCurrentPath: jest.fn(),
}));

describe("Router Tests", () => {
  let router;
  beforeEach(() => {
    getCurrentPath.mockReset();
    window.location.hash = "";
    window.history.replaceState({}, "", "/");
    router = createRouter();
  });

  test("navigate to a static route and assert correct component renders", () => {
    const mockComponent = jest.fn();
    getCurrentPath.mockReturnValue("/home");
    router.register("/home", mockComponent);
    router.navigate("/home");
    expect(mockComponent).toHaveBeenCalledWith({});
  });

  test("parse and inject dynamic route parameters into the component", () => {
    const mockComponent = jest.fn();
    getCurrentPath.mockReturnValue("/user/42/settings");
    router.register("/user/:id/:tab", mockComponent);
    router.navigate("/user/42/settings");
    expect(mockComponent).toHaveBeenCalledWith({
      id: "42",
      tab: "settings",
    });
  });

  test("navigate changes window location hash for standard navigation", () => {
    getCurrentPath.mockReturnValue("/old-path");
    router.navigate("/dashboard");
    expect(window.location.hash).toBe("#/dashboard");
  });
});
