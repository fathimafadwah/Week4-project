import { getCurrentPath } from "@utils/dom.js";

type Route = {
  path: string;
  regex: RegExp;
  paramNames: string[];
  component: (params: Record<string, string>) => HTMLElement;
};

export interface ApiResponse<T> {
  data: T;
  status: number;
}
export async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error!Status:${response.status}`);
  }
  const data = (await response.json()) as T;
  return { data, status: response.status };
}
export function createRouter() {
  const routes: Route[] = [];

  function register(
    path: string,
    component: (params: Record<string, string>) => HTMLElement,
  ) {
    const paramNames: string[] = [];
    const pattern: string = path
      .split("/")
      .filter(Boolean)
      .map((segment) => {
        if (segment.startsWith(":")) {
          paramNames.push(segment.slice(1));
          return "([^/]+)";
        }
        return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("/");

    const regex = new RegExp(`^/${pattern}/?$`);
    routes.push({ path, regex, paramNames, component });
  }

  function match(pathname: string) {
    for (const route of routes) {
      const result = route.regex.exec(pathname);
      if (result) {
        const params: Record<string, string> = {};
        route.paramNames.forEach((name, i) => {
          const paramValue = result[i + 1] ?? "";
          params[name] = decodeURIComponent(paramValue);
        });
        return { component: route.component, params };
      }
    }
    return null;
  }

  function render() {
    const pathname = getCurrentPath();
    const matched = match(pathname);

    if (matched) {
      matched.component(matched.params);
      return;
    }

    const notFound = routes.find((r) => r.path === "*");
    if (notFound) {
      notFound.component({});
    } else {
      console.warn(`No route matched for "${pathname}"`);
    }
  }

  function navigate(path: string, options: { replace?: boolean } = {}): void {
    const { replace = false } = options;
    if (getCurrentPath() === path) {
      render();
      return;
    }
    if (replace) {
      const url = `${window.location.pathname}${window.location.search}#${path}`;
      window.history.replaceState({}, "", url);
      render();
    } else {
      window.location.hash = path;
    }
  }

  function start() {
    window.addEventListener("hashchange", render);
    render();
  }

  return { register, navigate, start };
}
