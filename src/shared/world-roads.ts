import {tileflowWorldRoads, type TileflowRenderSelector, type TileflowRoadClass} from '@tileflow/core';

/** Roads under construction that become one of these road classes. */
export function worldConstructionSelector(
  ...roadClasses: readonly TileflowRoadClass[]
) {
  return {
    kind: 'all',
    selectors: [
      {kind: 'compare', field: 'class', operator: 'eq', value: 'construction'},
      {
        kind: 'in',
        field: 'type',
        values: [...new Set(roadClasses.flatMap((roadClass) => tileflowWorldRoads.constructionTypes[roadClass]))],
      },
    ],
  } as const satisfies TileflowRenderSelector<'road'>;
}

/** Roads of these classes, in service or, with `construction`, being built. */
export function worldRoadSelector(
  roadClasses: readonly TileflowRoadClass[],
  options: {construction?: boolean} = {},
) {
  const inService = {
    kind: 'in',
    field: 'class',
    values: [...new Set(roadClasses.flatMap((roadClass) => tileflowWorldRoads.inServiceClasses[roadClass]))],
  } as const satisfies TileflowRenderSelector<'road'>;
  return options.construction
    ? {kind: 'any', selectors: [inService, worldConstructionSelector(...roadClasses)]} as const
    : inService;
}
