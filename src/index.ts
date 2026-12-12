// The map logic (controller, renderers, designs, view state) is
// @mapconductor/js-for-mappls, shared with vue-for-mappls. This package adds the
// React map view and the React view-state hook, and re-exports the rest.
export { MapplsProvider } from '@mapconductor/js-for-mappls';
export { MapplsViewController } from '@mapconductor/js-for-mappls';
export { MapplsMapView, MapplsMapView2D } from './MapplsView.web';
export { MapplsDesign } from '@mapconductor/js-for-mappls';
export { MapplsViewState, useMapplsViewState } from './MapplsViewState';
export type { MapplsMapDesignType } from '@mapconductor/js-for-mappls';
export type { MapplsViewStateInterface } from './MapplsViewState';
export type { MapplsConfig } from '@mapconductor/js-for-mappls';
export type { MapplsMapViewProps } from './MapplsView.web';
export { ZoomAltitudeConverter } from '@mapconductor/js-for-mappls';

// Mappls renders through the Mappls Map API3, which loads MapLibre GL JS (and its
// Web Worker) itself from api.mappls.com. Consumers do not need to configure a
// MapLibre worker URL. `loadMappls` is exported for advanced use (e.g. preloading
// the script); the map components load it on demand.
export { loadMappls } from '@mapconductor/js-for-mappls';
