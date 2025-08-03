import { LoaderHydrationContext } from '~/hydration-data';
import { Route } from './+types/_._index';

export function loader({ context }: Route.LoaderArgs) {
  // Add some hydration data
  const hydrationData = context.get(LoaderHydrationContext);
  hydrationData.foo = 'bar';
  hydrationData.hello = 'world';

  return {
    title: 'Hello React Router',
  };
}

export default function Component({ loaderData }: Route.ComponentProps) {
  return <h1>{loaderData.title}</h1>;
}
