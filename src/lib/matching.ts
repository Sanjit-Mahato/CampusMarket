import type { Listing, WantedRequest, MatchResult } from '../types';

/**
 * Calculate a match score between a listing and a set of selected tags.
 * Score = count of overlapping tags + bonus for title/author text match.
 */
export function matchScore(listing: Listing, selectedTags: string[], searchText?: string): number {
  if (selectedTags.length === 0 && !searchText) return 0;

  let score = 0;
  const matchedTags: string[] = [];

  // Tag overlap
  const listingTagsLower = listing.tags.map((t) => t.toLowerCase());
  for (const tag of selectedTags) {
    if (listingTagsLower.includes(tag.toLowerCase())) {
      score += 1;
      matchedTags.push(tag);
    }
  }

  // Text match bonus
  if (searchText) {
    const needle = searchText.toLowerCase();
    if (listing.title.toLowerCase().includes(needle)) score += 2;
    if (listing.author.toLowerCase().includes(needle)) score += 1.5;
    if (listing.description.toLowerCase().includes(needle)) score += 0.5;
    // Check tags
    for (const tag of listing.tags) {
      if (tag.toLowerCase().includes(needle)) {
        score += 0.5;
        break;
      }
    }
  }

  return score;
}

/**
 * Rank listings by match score (highest first).
 */
export function rankListings(
  listings: Listing[],
  selectedTags: string[],
  searchText?: string
): MatchResult[] {
  return listings
    .map((listing) => {
      const score = matchScore(listing, selectedTags, searchText);
      const matchedTags = selectedTags.filter((t) =>
        listing.tags.map((lt) => lt.toLowerCase()).includes(t.toLowerCase())
      );
      return { listing, score, matchedTags };
    })
    .sort((a, b) => b.score - a.score);
}

/**
 * Filter listings by search text and/or tags.
 * Returns all listings if no filters are active (sorted by date).
 */
export function filterListings(
  listings: Listing[],
  selectedTags: string[],
  searchText: string
): Listing[] {
  const hasFilters = selectedTags.length > 0 || searchText.trim().length > 0;

  if (!hasFilters) {
    // Default: sort by newest first
    return [...listings]
      .filter((l) => l.status === 'available')
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  const ranked = rankListings(
    listings.filter((l) => l.status === 'available'),
    selectedTags,
    searchText.trim()
  );

  // Only return listings with some match
  return ranked.filter((r) => r.score > 0).map((r) => r.listing);
}

/**
 * Count how many wanted requests match a listing's tags.
 */
export function countWantedMatches(listing: Listing, wantedRequests: WantedRequest[]): number {
  return wantedRequests.filter((req) => {
    const overlap = req.tags.filter((t) =>
      listing.tags.map((lt) => lt.toLowerCase()).includes(t.toLowerCase())
    );
    // Also check title match
    const titleMatch =
      req.title &&
      listing.title.toLowerCase().includes(req.title.toLowerCase());
    return overlap.length > 0 || titleMatch;
  }).length;
}

/**
 * Get wanted requests that match a given set of tags.
 */
export function getMatchingWantedRequests(
  tags: string[],
  title: string,
  wantedRequests: WantedRequest[]
): WantedRequest[] {
  return wantedRequests.filter((req) => {
    const overlap = req.tags.filter((t) =>
      tags.map((lt) => lt.toLowerCase()).includes(t.toLowerCase())
    );
    const titleMatch =
      req.title && title.toLowerCase().includes(req.title.toLowerCase());
    return overlap.length > 0 || titleMatch;
  });
}
