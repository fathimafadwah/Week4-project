export function createStore(initialState, reducer, middlewares = []) {
  let state = initialState;
  const listeners = new Set();

  function getState() {
    return state;
  }

  function baseDispatch(action) {
    state = reducer(state, action);
    listeners.forEach((listener) => listener(state));
    return action;
  }
  const storeAPI = {
    getState,
    dispatch: (action) => dispatch(action),
  };

  let dispatch = baseDispatch;
  middlewares
    .slice()
    .reverse()
    .forEach((middleware) => {
      dispatch = middleware(storeAPI)(dispatch);
    });

  function subscribe(listener, selector) {
    if (!selector) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    let lastValue = selector(state);
    const wrapped = (newState) => {
      const nextValue = selector(newState);
      if (!shallowEqual(nextValue, lastValue)) {
        lastValue = nextValue;
        listener(newState);
      }
    };
    listeners.add(wrapped);
    return () => listeners.delete(wrapped);
  }

  return { getState, dispatch:(action)=>dispatch(action), subscribe };
}

function shallowEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== "object" ||
    a === null ||
    typeof b !== "object" ||
    b === null
  ) {
    return false;
  }
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => Object.is(a[key], b[key]));
}
