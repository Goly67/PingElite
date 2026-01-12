#!/usr/bin/env node
// Fetches player names and ELOs from a WorldTableTennis event page and
// replaces the `demoPlayers` array in leaderboard.html with the top N players.

const fs = require('fs');
const path = require('path');
const axios = require('axios');
const cheerio = require('cheerio');

const DEFAULT_URL = 'https://www.worldtabletennis.com/eventInfo?selectedTab=Matches&eventId=3275';
const DEFAULT_OUT = path.join(process.cwd(), 'leaderboard.html');
const DEFAULT_LIMIT = 10;

async function fetchPage(url) {
  const res = await axios.get(url, { headers: { 'User-Agent': 'pingelite-scraper/1.0' } });
  return res.data;
}

function extractPlayers(html, limit = DEFAULT_LIMIT) {
  const $ = cheerio.load(html);
  const players = new Map();

  // Strategy: find any anchor linking to a player profile, or player name elements.
  // Common patterns on WTT: links with '/playerProfile' or '/player/' in href.
  $('a[href*="player"]').each((i, el) => {
    if (players.size >= limit) return;
    const name = $(el).text().trim();
    const href = $(el).attr('href') || '';
    if (!name) return;
    if (!players.has(name)) {
      // try to find rating near the element (sibling or parent text)
      let elo = null;
      const parentText = $(el).parent().text();
      const ratingMatch = parentText && parentText.match(/\b(\d{3,4})\b/);
      if (ratingMatch) elo = Number(ratingMatch[1]);

      // try to extract country if available in title or nearby img alt
      let country = null;
      const countryImg = $(el).closest('tr').find('img[src*="flag"]');
      if (countryImg && countryImg.length) country = countryImg.attr('alt') || null;

      players.set(name, { name, elo: elo || null, country: country || null });
    }
  });

  // Fallback: search for elements that look like player name blocks
  if (players.size < limit) {
    const possible = $('[class*=player], [class*=Player], .player-name, .playerName');
    possible.each((i, el) => {
      if (players.size >= limit) return;
      const name = $(el).text().trim();
      if (!name) return;
      if (!players.has(name)) players.set(name, { name, elo: null, country: null });
    });
  }

  // Final fallback: pull words that look like names from match listings
  if (players.size < limit) {
    const text = $('body').text();
    const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
    for (const line of lines) {
      if (players.size >= limit) break;
      // naive: names often contain a space and capital letters
      if (/[A-Z][a-z]+\s+[A-Z][a-z]+/.test(line)) {
        const name = line.match(/[A-Z][a-z]+\s+[A-Z][a-z]+/)[0];
        if (!players.has(name)) players.set(name, { name, elo: null, country: null });
      }
    }
  }

  return Array.from(players.values()).slice(0, limit).map((p, idx) => ({
    id: idx + 1,
    name: p.name,
    elo: p.elo || 1200,
    wins: null,
    losses: null,
    country: p.country || 'Unknown',
    flag: null,
    region: 'unknown',
    ranking: idx + 1
  }));
}

function replaceDemoPlayers(htmlFilePath, players) {
  const content = fs.readFileSync(htmlFilePath, 'utf8');
  const startMarker = /const\s+demoPlayers\s*=\s*\[/m;
  if (!startMarker.test(content)) {
    throw new Error('Could not find demoPlayers array in ' + htmlFilePath);
  }

  // Build replacement JS array string
  const playersString = JSON.stringify(players, null, 4).replace(/"(\w+)":/g, '$1:');
  // create final snippet: const demoPlayers = [ {...}, ... ];
  const replacement = `const demoPlayers = ${playersString};`;

  // Replace from 'const demoPlayers = [' up to the closing '];' that follows
  const newContent = content.replace(/const\s+demoPlayers\s*=\s*\[[\s\S]*?\];/m, replacement + '\n');
  fs.writeFileSync(htmlFilePath, newContent, 'utf8');
}

async function main() {
  const argv = process.argv.slice(2);
  const urlArgIndex = argv.findIndex(a => a === '--url');
  const outArgIndex = argv.findIndex(a => a === '--out');
  const limitArgIndex = argv.findIndex(a => a === '--limit');

  const url = (urlArgIndex >= 0 && argv[urlArgIndex + 1]) || DEFAULT_URL;
  const out = (outArgIndex >= 0 && argv[outArgIndex + 1]) || DEFAULT_OUT;
  const limit = (limitArgIndex >= 0 && parseInt(argv[limitArgIndex + 1], 10)) || DEFAULT_LIMIT;

  console.log('Fetching', url);
  const html = await fetchPage(url);
  console.log('Parsing...');
  const players = extractPlayers(html, limit);
  console.log('Found', players.length, 'players. Writing to', out);

  // Save a JSON backup
  const backupJson = out + '.players.json';
  fs.writeFileSync(backupJson, JSON.stringify(players, null, 2), 'utf8');
  console.log('Wrote backup JSON to', backupJson);

  try {
    replaceDemoPlayers(out, players);
    console.log('leaderboard.html updated successfully');
  } catch (err) {
    console.error('Failed to update leaderboard.html:', err.message);
    console.error('You can manually copy', backupJson, 'into your file.');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
