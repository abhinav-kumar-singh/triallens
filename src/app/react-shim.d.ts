declare module "react" {
  const React: any;
  export default React;
  export function useState<T>(initial: T): [T, (value: any) => void];
  export function useMemo<T>(fn: () => T, deps: any[]): T;
  export function useEffect(fn: () => void, deps: any[]): void;
  export function useRef<T>(initial: T): { current: T };
}
declare module "react-dom/client";
declare module "react-dom/server";
declare module "react/jsx-runtime";
declare namespace JSX {
  interface IntrinsicElements {
    [elementName: string]: any;
  }
}
