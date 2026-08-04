/** @jest-environment jsdom */
import {
  jest,
  describe,
  beforeEach,
  afterEach,
  test,
  expect,
} from "@jest/globals";
import { fetchData, createRouter } from "./router.js";
import { getCurrentPath } from "@utils/dom.js";
jest.mock("@utils/dom.js", () => ({
  getCurrentPath: jest.fn(),
}));

const mockedGetCurrentPath = getCurrentPath as jest.MockedFunction<
  typeof getCurrentPath
>;

type MockComponent = (params: Record<string, string>) => HTMLElement;

interface UserProfile {
  id: number;
  username: string;
}
describe("Router Tests", () => {
  let router: ReturnType<typeof createRouter>;
  let fetchSpy: jest.SpiedFunction<typeof fetch>;

  const mockedGetCurrentPath = getCurrentPath as jest.MockedFunction<
    typeof getCurrentPath
  >;

  beforeEach(() => {
    mockedGetCurrentPath.mockReset();
    window.location.hash = "";
    window.history.replaceState({}, "", "/");
    if (!globalThis.fetch) {
      globalThis.fetch = jest.fn() as unknown as typeof fetch;
    }
    fetchSpy = jest.spyOn(globalThis, "fetch");

    router = createRouter();
    router.start();
  });

  afterEach(() => {
    if (fetchSpy) {
      fetchSpy.mockRestore();
    }
  });

  test("fetchData return correctly typesdd mock response and verifies data types", async () => {
    const mockUser: UserProfile = {
      id: 42,
      username: "Alex",
    };
    fetchSpy.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => mockUser,
    } as Response);

    const result = await fetchData<UserProfile>("/api/user/42");
    expect(fetchSpy).toHaveBeenCalledWith("/api/user/42");
    expect(result.status).toBe(200);
    expect(result.data).toEqual(mockUser);

    const verifiedId: number = result.data.id;
    const verifiedName: string = result.data.username;
    expect(typeof verifiedId).toBe("number");
    expect(typeof verifiedName).toBe("string");
  });

  test("navigate to a static route and assert correct component renders", async () => {
    const mockComponent = jest.fn() as unknown as MockComponent;
    mockedGetCurrentPath.mockReturnValue("/home");
    router.register("/home", mockComponent);
    router.navigate("/home");
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mockComponent).toHaveBeenCalledWith({});
  });

  test("parse and inject dynamic route parameters into the component", async () => {
    const mockComponent = jest.fn() as unknown as MockComponent;
    mockedGetCurrentPath.mockReturnValue("/user/42/settings");
    router.register("/user/:id/:tab", mockComponent);
    router.navigate("/user/42/settings");
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mockComponent).toHaveBeenCalledWith({
      id: "42",
      tab: "settings",
    });
  });

  test("navigate changes window location hash for standard navigation", () => {
    mockedGetCurrentPath.mockReturnValue("/old-path");
    router.navigate("/dashboard");
    expect(window.location.hash).toBe("#/dashboard");
  });
});
