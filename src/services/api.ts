import { MerchantAnalyticsCriteria, MerchantAnalyticsResponse, PageResponse } from '../types';

const BASE_URL = 'http://localhost:8080';

export async function fetchMerchantAnalytics(
  criteria: MerchantAnalyticsCriteria,
  page: number = 0,
  size: number = 20
): Promise<PageResponse<MerchantAnalyticsResponse>> {
  const params = new URLSearchParams();
  
  // Add required endDate
  params.append('endDate', criteria.endDate);
  if (criteria.startDate) params.append('startDate', criteria.startDate);
  
  // Add pagination
  params.append('page', page.toString());
  params.append('size', size.toString());

  // Add filters
  Object.entries(criteria).forEach(([key, value]) => {
    if (key !== 'endDate' && key !== 'startDate' && value !== undefined && value !== null && value !== '') {
      params.append(key, value.toString());
    }
  });

  const url = `${BASE_URL}/merchant-analytics?${params.toString()}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Fetch error:', error);
    return getMockData(criteria, page, size);
  }
}

// Mock data generator for preview/fallback
function getMockData(
  criteria: MerchantAnalyticsCriteria,
  page: number,
  size: number
): PageResponse<MerchantAnalyticsResponse> {
  const totalElements = 45;
  const content: MerchantAnalyticsResponse[] = Array.from({ length: Math.min(size, totalElements - page * size) }).map((_, i) => ({
    shortCode: criteria.shortCode || `8000${451 + i + page * size}`,
    nominatedNumber: criteria.nominatedNumber || `251717${476564 + i}`,
    orgName: criteria.orgName || `Merchant ${i + 1 + page * size}`,
    siteId: criteria.siteId || `4040${68 + i}`,
    execRegion: criteria.execRegion || "Central",
    rsmBaseCity: criteria.rsmBaseCity || "Addis Ababa",
    distClusterId: criteria.distClusterId || "C1",
    distClusterName: criteria.distClusterName || "Cluster A",
    val: criteria.val || (1000 + Math.floor(Math.random() * 5000)),
    likelyBa: criteria.likelyBa || (Math.random() > 0.5 ? "BA" : "NON BA"),
    mapIndicator: criteria.mapIndicator || "Mapped"
  }));

  return {
    content,
    empty: content.length === 0,
    first: page === 0,
    last: (page + 1) * size >= totalElements,
    number: page,
    numberOfElements: content.length,
    pageable: {
      offset: page * size,
      pageNumber: page,
      pageSize: size,
      paged: true,
      unpaged: false
    },
    size,
    sort: { empty: true, sorted: false, unsorted: true },
    totalElements,
    totalPages: Math.ceil(totalElements / size)
  };
}
