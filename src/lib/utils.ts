import { useSyncExternalStore } from "react";

export { cn } from "cn";

const emptySubscribe = () => () => {};

/** Returns true on the client after hydration without triggering effect-based re-renders. */
export function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
