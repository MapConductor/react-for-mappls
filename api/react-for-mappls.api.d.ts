import { MapplsViewStateInterface, MapplsViewStateParams } from '@mapconductor/js-for-mappls';
export { MapplsConfig, MapplsDesign, MapplsMapDesignType, MapplsProvider, MapplsViewController, MapplsViewState, MapplsViewStateInterface, ZoomAltitudeConverter, loadMappls } from '@mapconductor/js-for-mappls';
import React from 'react';
import { MapViewBaseProps, GeoRectBounds, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions } from '@mapconductor/js-sdk-core';

interface MapplsMapViewProps extends MapViewBaseProps<MapplsViewStateInterface> {
    maxZoom?: number;
    minZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    containerStyle?: React.CSSProperties;
    onError?: (error: Error) => void;
    children?: React.ReactNode;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
}
declare function MapplsMapView(props: MapplsMapViewProps): React.JSX.Element;
declare function MapplsMapView2D(props: MapplsMapViewProps): React.JSX.Element;

declare function useMapplsViewState(params?: MapplsViewStateParams): MapplsViewStateInterface;

export { MapplsMapView, MapplsMapView2D, useMapplsViewState };
export type { MapplsMapViewProps };
