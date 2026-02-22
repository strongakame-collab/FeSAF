/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MerchantAnalyticsResponse {
  shortCode: string;
  nominatedNumber: string;
  orgName: string;
  siteId: string;
  execRegion: string | null;
  rsmBaseCity: string | null;
  distClusterId: string | null;
  distClusterName: string | null;
  val: number;
  likelyBa: string;
  mapIndicator: string;
}

export interface Pageable {
  offset: number;
  pageNumber: number;
  pageSize: number;
  paged: boolean;
  unpaged: boolean;
}

export interface Sort {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

export interface PageResponse<T> {
  content: T[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  pageable: Pageable;
  size: number;
  sort: Sort;
  totalElements: number;
  totalPages: number;
}

export interface MerchantAnalyticsCriteria {
  shortCode?: string;
  nominatedNumber?: string;
  orgName?: string;
  siteId?: string;
  execRegion?: string;
  rsmBaseCity?: string;
  distClusterId?: string;
  distClusterName?: string;
  val?: number;
  likelyBa?: string;
  mapIndicator?: string;
  startDate?: string;
  endDate: string; // Required by the API
}
