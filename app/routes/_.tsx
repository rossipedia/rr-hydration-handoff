import { Outlet } from 'react-router';
import { useHydrationData } from '~/hydration-data';

export default function Component() {
  const hydrationData = useHydrationData();
  return (
    <div className="prose container mx-auto max-w-3xl my-8">
      <Outlet />
      <hr />

      <h3>Hydration Data</h3>
      <pre>{JSON.stringify(hydrationData, null, 2)}</pre>
    </div>
  );
}
