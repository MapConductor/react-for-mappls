import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  MapplsViewState,
  type MapplsViewStateInterface,
  type MapplsViewStateParams,
} from '@mapconductor/js-for-mappls';

// The view state itself lives in @mapconductor/js-for-mappls, shared with
// vue-for-mappls. Only the React hook stays here.
export { MapplsViewState };
export type { MapplsViewStateInterface, MapplsViewStateParams };

export function useMapplsViewState(params: MapplsViewStateParams = {}): MapplsViewStateInterface {
  const [state] = useState(() => new MapplsViewState(params));
  useObservedMapViewState(state);
  return state;
}
