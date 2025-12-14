#!/usr/bin/env node
require('dotenv').config();
const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const path = require('path');
const { MeiliSearch } = require('meilisearch');

const app = express();
const PORT = process.env.PORT || 3000;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '*').split(',');
const ENABLE_BASIC_AUTH = process.env.ENABLE_BASIC_AUTH === 'true';
const BASIC_AUTH_USER = process.env.BASIC_AUTH_USER || 'admin';
const BASIC_AUTH_PASS = process.env.BASIC_AUTH_PASS || 'password';
const HOST = process.env.MEILI_HOST || 'http://localhost:7700';
const API_KEY = process.env.MEILI_API_KEY || process.env.MEILI_MASTER_KEY || '';
const INDEX = process.env.MEILI_INDEX || 'posts';

app.use(express.json());
app.use(rateLimit({ windowMs: 60*1000, max: 60 }));
app.use(cors({ origin: (origin, cb)=>{ if(!origin || ALLOWED_ORIGINS.includes('*') || ALLOWED_ORIGINS.includes(origin)) cb(null,true); else cb(new Error('Not allowed by CORS')); }, credentials: true }));

if (ENABLE_BASIC_AUTH) {
  app.use((req,res,next)=>{
    const hdr = req.headers.authorization || '';
    const m = /^Basic\s+(.+)$/.exec(hdr);
    if (!m) return res.status(401).set('WWW-Authenticate','Basic').end();
    const [u,p] = Buffer.from(m[1],'base64').toString('utf-8').split(':');
    if (u!==BASIC_AUTH_USER || p!==BASIC_AUTH_PASS) return res.status(401).end();
    next();
  });
}

const client = new MeiliSearch({ host: HOST, apiKey: API_KEY });

app.get('/health', (req,res)=> res.json({ ok:true, host: HOST, index: INDEX }));

// serve demo static files with simple caching
app.use('/demo', express.static(path.join(process.cwd(), 'demo'), { maxAge: '3600' }));

app.get('/', (req,res)=>{
  res.status(200).send('LiteSearch API server running');
});

app.post('/search', async (req,res)=>{
  try {
    const { q='', filters='', page=1, per_page=10 } = req.body||{};
    const offset = (Number(page)-1) * Number(per_page);
    const r = await client.index(INDEX).search(q, { limit: Number(per_page), offset, filter: filters||undefined });
    res.json({ hits: r.hits, totalHits: r.estimatedTotalHits, processingTimeMs: r.processingTimeMs, page: Number(page), per_page: Number(per_page) });
  } catch (e) {
    res.status(500).json({ error: 'search_failed' });
  }
});

app.listen(PORT, ()=>{
  console.log(`Starting development server at http://localhost:${PORT}/`);
  console.log(`API: http://localhost:${PORT}/search`);
});
