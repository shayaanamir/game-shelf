// ============================================================
// IGDB API Service
// Demonstrates: Fetch API, async/await, OAuth token flow
// ============================================================

import { IGDB_CLIENT_ID, IGDB_CLIENT_SECRET, IGDB_BASE_URL, TWITCH_TOKEN_URL } from '../config/igdb';

// In-memory token cache for the current session
let _accessToken = null;
let _tokenExpiry = null;

/**
 * Fetches a Twitch OAuth access token for the IGDB API.
 * Uses async/await + Fetch API (POST with form parameters).
 */
async function fetchToken() {
    // Return cached token if still valid
    if (_accessToken && _tokenExpiry && Date.now() < _tokenExpiry) {
        return _accessToken;
    }

    const url = `${TWITCH_TOKEN_URL}?client_id=${IGDB_CLIENT_ID}&client_secret=${IGDB_CLIENT_SECRET}&grant_type=client_credentials`;

    const response = await fetch(url, { method: 'POST' });

    if (!response.ok) {
        throw new Error(`Token fetch failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    _accessToken = data.access_token;
    // Cache the token for 90% of its lifetime to avoid expiry edge cases
    _tokenExpiry = Date.now() + data.expires_in * 1000 * 0.9;

    return _accessToken;
}

/**
 * Searches IGDB for games matching the given query.
 * Uses async/await + Fetch API (POST with IGDB query syntax).
 *
 * @param {string} query - The search term
 * @param {number} limit - Max number of results (default 20)
 * @returns {Promise<Array>} Array of game objects { id, name, coverUrl, summary, rating }
 */
export async function searchGames(query, limit = 20) {
    const token = await fetchToken();

    const body = `
        fields id, name, cover.url, summary, rating, first_release_date, genres.name;
        search "${query}";
        limit ${limit};
        where version_parent = null;
    `;

    const response = await fetch(`${IGDB_BASE_URL}/games`, {
        method: 'POST',
        headers: {
            'Client-ID': IGDB_CLIENT_ID,
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'text/plain',
        },
        body,
    });

    if (!response.ok) {
        throw new Error(`IGDB search failed: ${response.status} ${response.statusText}`);
    }

    const games = await response.json();

    // Transform IGDB response into our app's game shape
    return games.map(game => ({
        igdbId: game.id,
        name: game.name,
        // IGDB returns thumbnail URLs — upgrade to high-res cover
        coverUrl: game.cover?.url
            ? 'https:' + game.cover.url.replace('t_thumb', 't_cover_big')
            : null,
        summary: game.summary ?? null,
        rating: game.rating ? Math.round(game.rating) : null,
        releaseYear: game.first_release_date
            ? new Date(game.first_release_date * 1000).getFullYear()
            : null,
        genres: game.genres?.map(g => g.name) ?? [],
    }));
}

/**
 * Fetches a single game by IGDB ID.
 * @param {number} igdbId
 */
export async function fetchGameById(igdbId) {
    const token = await fetchToken();

    const body = `
        fields id, name, cover.url, summary, rating, first_release_date, genres.name;
        where id = ${igdbId};
        limit 1;
    `;

    const response = await fetch(`${IGDB_BASE_URL}/games`, {
        method: 'POST',
        headers: {
            'Client-ID': IGDB_CLIENT_ID,
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'text/plain',
        },
        body,
    });

    if (!response.ok) {
        throw new Error(`IGDB fetch failed: ${response.status}`);
    }

    const games = await response.json();
    if (!games.length) return null;

    const game = games[0];
    return {
        igdbId: game.id,
        name: game.name,
        coverUrl: game.cover?.url
            ? 'https:' + game.cover.url.replace('t_thumb', 't_cover_big')
            : null,
        summary: game.summary ?? null,
        rating: game.rating ? Math.round(game.rating) : null,
        releaseYear: game.first_release_date
            ? new Date(game.first_release_date * 1000).getFullYear()
            : null,
        genres: game.genres?.map(g => g.name) ?? [],
    };
}

/**
 * Fetches popular games from IGDB using the hypes (popscore) field.
 * Sorted by hypes descending — this is IGDB's built-in popularity metric.
 * @param {number} limit - Max results (default 10)
 */
export async function fetchPopularGames(limit = 10) {
    const token = await fetchToken();

    const body = `
        fields id, name, cover.url, summary, rating, first_release_date, genres.name, hypes;
        where hypes != null & cover != null & version_parent = null;
        sort hypes desc;
        limit ${limit};
    `;

    const response = await fetch(`${IGDB_BASE_URL}/games`, {
        method: 'POST',
        headers: {
            'Client-ID': IGDB_CLIENT_ID,
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'text/plain',
        },
        body,
    });

    if (!response.ok) {
        throw new Error(`IGDB popular fetch failed: ${response.status}`);
    }

    const games = await response.json();
    return games.map(game => ({
        igdbId: game.id,
        name: game.name,
        coverUrl: game.cover?.url
            ? 'https:' + game.cover.url.replace('t_thumb', 't_cover_big')
            : null,
        summary: game.summary ?? null,
        rating: game.rating ? Math.round(game.rating) : null,
        hypes: game.hypes ?? null,
        releaseYear: game.first_release_date
            ? new Date(game.first_release_date * 1000).getFullYear()
            : null,
        genres: game.genres?.map(g => g.name) ?? [],
    }));
}

