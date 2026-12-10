import { useEffect, useState } from 'react'

export function useAsyncData(fetcher, initialValue) {
  const [data, setData] = useState(initialValue)

  useEffect(() => {
    let cancelled = false

    Promise.resolve()
      .then(() => fetcher())
      .then((result) => {
        if (!cancelled) {
          setData(result)
        }
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [fetcher])

  return [data, setData]
}
