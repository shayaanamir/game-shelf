import * as SQLite from 'expo-sqlite';

// Open (or create) the database file
const db = SQLite.openDatabaseSync('gameshelf.db');

// ── Initialization ───────────────────────────────────────────

export function initDB() {
    db.execSync(`
        CREATE TABLE IF NOT EXISTS library (
            id          TEXT PRIMARY KEY NOT NULL,
            title       TEXT NOT NULL,
            status      TEXT NOT NULL DEFAULT 'Backlog',
            cover_url   TEXT,
            igdb_id     INTEGER,
            summary     TEXT,
            rating      INTEGER,
            added_at    INTEGER NOT NULL
        );
    `);
    console.log('[SQLite] Database initialized.');
}

// ── CRUD Operations ──────────────────────────────────────────

/**
 * Inserts a new game into the library table.
 * @param {{ id, title, status, coverUrl, igdbId, summary, rating }} game
 */
export function addGameToDB(game) {
    db.runSync(
        `INSERT OR IGNORE INTO library (id, title, status, cover_url, igdb_id, summary, rating, added_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
        [
            game.id,
            game.title,
            game.status ?? 'Backlog',
            game.coverUrl ?? null,
            game.igdbId ?? null,
            game.summary ?? null,
            game.rating ?? null,
            Date.now(),
        ]
    );
}

/**
 * Returns all games from the library, newest first.
 * @returns {Array} Array of game row objects
 */
export function getAllGames() {
    const rows = db.getAllSync(
        `SELECT id, title, status, cover_url AS coverUrl, igdb_id AS igdbId,
                summary, rating, added_at AS addedAt
         FROM library
         ORDER BY added_at DESC;`
    );
    return rows;
}

/**
 * Updates the status of a game.
 * @param {string} id - The game's local UUID
 * @param {string} status - 'Backlog' | 'Playing' | 'Completed'
 */
export function updateGameStatus(id, status) {
    db.runSync(
        `UPDATE library SET status = ? WHERE id = ?;`,
        [status, id]
    );
}

/**
 * Deletes a game from the library.
 * @param {string} id
 */
export function deleteGameFromDB(id) {
    db.runSync(
        `DELETE FROM library WHERE id = ?;`,
        [id]
    );
}
