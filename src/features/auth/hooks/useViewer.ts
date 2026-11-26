import { getRouteApi } from '@tanstack/react-router';
export function useViewer() { return getRouteApi('/_authenticated').useRouteContext().viewer; }
