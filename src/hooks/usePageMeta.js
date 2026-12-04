import { useEffect } from 'react'

let metaTagRef = null

export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — Devendra` : 'Devendra — Frontend developer'
    if (description) {
      if (!metaTagRef) {
        metaTagRef = document.querySelector('meta[name="description"]')
        if (!metaTagRef) {
          metaTagRef = document.createElement('meta')
          metaTagRef.setAttribute('name', 'description')
          document.head.appendChild(metaTagRef)
        }
      }
      metaTagRef.setAttribute('content', description)
    }
  }, [title, description])
}
