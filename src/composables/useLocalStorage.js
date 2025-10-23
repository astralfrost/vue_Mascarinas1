export function useLocalStorage(key, defaultValue = []) {
  const read = () => {
    try {
      const data = JSON.parse(localStorage.getItem(key))
      return Array.isArray(data) ? data : defaultValue
    } catch (e) {
      console.error('LocalStorage read error:', e)
      return defaultValue
    }
  }

  const write = (value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.error('LocalStorage write error:', e)
    }
  }

  const clear = () => {
    try {
      localStorage.removeItem(key)
    } catch (e) {
      console.error('LocalStorage clear error:', e)
    }
  }

  return { read, write, clear }
}
