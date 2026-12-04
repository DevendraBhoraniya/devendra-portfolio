// Singleton Lenis instance for the app. Only one SmoothScroll should exist at a time.
let instance = null
let mounted = false

export const setLenis = value => {
  instance = value
}

export const getLenis = () => instance

export const isLenisMounted = () => mounted

export const setLenisMounted = value => {
  mounted = value
}