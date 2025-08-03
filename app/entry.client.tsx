import { startTransition, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { HydratedRouter } from 'react-router/dom';
import { HydrationDataContextProvider } from './hydration-data';

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydrationDataContextProvider>
        <HydratedRouter />
      </HydrationDataContextProvider>
    </StrictMode>
  );
});
