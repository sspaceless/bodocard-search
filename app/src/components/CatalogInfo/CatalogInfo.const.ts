import syncMetadata from '../../../../data/sync.json';
import { catalog } from '../../catalog';
import type { SyncMetadata } from './CatalogInfo.types';

export const { lastSyncedAt, lastClassifiedAt }: SyncMetadata = syncMetadata;
export const catalogCount = catalog.length;
export const unclassifiedCount = catalog.filter((row) => row.tags.length === 0).length;
