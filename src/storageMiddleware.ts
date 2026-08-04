export function createStorageMiddleware(key = 'tasks') {
    return (store: { getState: () => { tasks: unknown } }) =>
        (next: (action: unknown) => unknown) =>
        (action: unknown) => {
            const result = next(action)
            try {
                localStorage.setItem(key, JSON.stringify(store.getState().tasks))
            } catch (err) {
                console.error('Failed to persist tasks to localstoarge', err)
            }
            return result
        }
}