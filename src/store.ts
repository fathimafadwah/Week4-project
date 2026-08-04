type Dispatch<A> = (action: A) => A;
type StateGetter<S> = () => S;
type Reducer<S, A> = (state: S, action: A) => S;
type Middleware<S, A> = (storeAPI: {
  getState: StateGetter<S>;
  dispatch: Dispatch<A>;
}) => (next: Dispatch<A>) => Dispatch<A>;

export function createStore<S, A>(
  initialState: S,
  reducer: Reducer<S, A>,
  middlewares: Middleware<S, A>[] = [],
) {
  let state: S = initialState;
  const listeners = new Set<(state: S) => void>();

  function getState() {
    return state;
  }

  function baseDispatch(action: A) {
    state = reducer(state, action);
    listeners.forEach((listener) => listener(state));
    return action;
  }
  const storeAPI = {
    getState,
    dispatch: (action: A) => dispatch(action),
  };

  let dispatch = baseDispatch;
  middlewares
    .slice()
    .reverse()
    .forEach((middleware) => {
      dispatch = middleware(storeAPI)(dispatch);
    });

  function subscribe<T>(
    listener: (state: S) => void,
    selector?: (state: S) => T,
  ) {
    if (!selector) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    let lastValue = selector(state);
    const wrapped = (newState: S) => {
      const nextValue = selector(newState);
      if (!shallowEqual(nextValue, lastValue)) {
        lastValue = nextValue;
        listener(newState);
      }
    };
    listeners.add(wrapped);
    return () => listeners.delete(wrapped);
  }

  return { getState, dispatch: (action: A) => dispatch(action), subscribe };
}

function shallowEqual<T>(a: T, b: T): boolean {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== "object" ||
    a === null ||
    typeof b !== "object" ||
    b === null
  ) {
    return false;
  }
  const keysA = Object.keys(a as Record<string, unknown>);
  const keysB = Object.keys(b as Record<string, unknown>);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) =>
    Object.is(
      (a as Record<string, unknown>)[key],
      (b as Record<string, unknown>)[key],
    ),
  );
}

export class Queue<T> {
  private items: T[] = [];

  enqueue(item: T): void {
    this.items.push(item);
  }
  dequeue(): T | undefined {
    return this.items.shift();
  }
  peek(): T | undefined {
    return this.items[0];
  }
  get size(): number {
    return this.items.length;
  }
  isEmpty(): boolean {
    return this.items.length === 0;
  }
}
