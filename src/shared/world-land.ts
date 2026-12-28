import type {TileflowRenderSelector} from '@tileflow/core';
import type {PropertiesOf, world} from '@tileflow/core/tilesets';

type GroundLayer = typeof world.layers.landuse | typeof world.layers.landuseOverlay;
export type GroundClass = PropertiesOf<GroundLayer>['class'];
export type GroundSelector = TileflowRenderSelector<'landuse' | 'landuseOverlay'>;

export function groundClass(...classes: GroundClass[]): GroundSelector {
  return {field: 'class', kind: 'in', values: classes};
}
