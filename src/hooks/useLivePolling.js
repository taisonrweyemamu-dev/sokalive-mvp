import { useEffect } from "react";

export function useLivePolling(callback, intervalMs = 30000) {
  useEffect(() => {
    const timer = setInterval(() => {
      callback();
    }, intervalMs);

    return () => clearInterval(timer);
  }, [callback, intervalMs]);
}