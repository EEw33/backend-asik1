const { version } = require('../package.json');

// EXTERNAL_API_URL can be overridden in .env, for example to demonstrate the 502 answer.
const EXTERNAL_API_URL = process.env.EXTERNAL_API_URL || 'https://open.er-api.com/v6/latest/USD';
const TIMEOUT_MS = 5000;

function getInfo(req, res) {
  res.status(200).json({
    name: 'TechStore',
    version,
    description: 'Electronics catalog and order system built with Node.js, Express and PostgreSQL',
    group: 'IT-2513',
    team: ['Arlan Narushev', 'Isatay Makhambetuly', 'Emir Bakizhanov'],
  });
}

// Exchange rates for showing store prices in other currencies.
async function getExternal(req, res) {
  try {
    const response = await fetch(EXTERNAL_API_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    // fetch() does not throw on 4xx/5xx answers, so the status is checked here.
    if (!response.ok) throw new Error(`External API answered with status ${response.status}`);

    const data = await response.json();
    const { KZT, EUR, RUB } = data.rates;
    res.status(200).json({
      source: 'open.er-api.com',
      base: data.base_code,
      updated_at: data.time_last_update_utc,
      rates: { KZT, EUR, RUB },
    });
  } catch (err) {
    console.error('External API error:', err.message);
    res.status(502).json({ error: 'External API is unavailable' });
  }
}

module.exports = { getInfo, getExternal };
