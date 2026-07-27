import { getCurrentPath } from "./utils/dom.js";

export function createRouter() {
  const routes = [];

  function register(path, component) {
    const paramNames = [];
    const pattern = path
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

  function match(pathname) {
    for (const route of routes) {
      const result = route.regex.exec(pathname);
      if (result) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = decodeURIComponent(result[i + 1]);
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

  function navigate(path, { replace = false } = {}) {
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

