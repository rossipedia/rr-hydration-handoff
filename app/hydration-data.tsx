import {
  createContext as createReactContext,
  PropsWithChildren,
  useContext,
} from 'react';
import { unstable_createContext as createReactRouterContext } from 'react-router';
import invariant from 'tiny-invariant';

type HydrationDataContextValue = {
  [key: string]: any;
};

export const LoaderHydrationContext =
  createReactRouterContext<HydrationDataContextValue>();

const ReactHydrationDataContext =
  createReactContext<HydrationDataContextValue | null>(null);

declare global {
  interface Window {
    __HYDRATION_DATA__: HydrationDataContextValue;
  }
}

export function HydrationDataContextProvider({
  children,
  value = window.__HYDRATION_DATA__,
}: PropsWithChildren<{ value?: HydrationDataContextValue }>) {
  return (
    <ReactHydrationDataContext.Provider value={value}>
      {children}
    </ReactHydrationDataContext.Provider>
  );
}

export function useHydrationData() {
  const hydrationData = useContext(ReactHydrationDataContext);
  invariant(!!hydrationData, 'Hydration data context is not available');
  return hydrationData;
}

export function HydrationDataHandoff() {
  const hydrationData = useHydrationData();
  invariant(hydrationData);
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `window.__HYDRATION_DATA__ = ${JSON.stringify(hydrationData)};`,
      }}
    />
  );
}
