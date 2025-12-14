#!/usr/bin/env node
const { MeiliSearch } = require('meilisearch');
const fs = require('fs');
const path = require('path');

const host = process.env.MEILI_HOST || 'http://localhost:7700';
const apiKey = process.env.MEILI_API_KEY || process.env.MEILI_MASTER_KEY || '';
const indexName = process.env.MEILI_INDEX_NAME || 'posts';
const dataFile = process.env.DATA_FILE || path.join(__dirname, '..', 'examples', 'sample-data.json');

async function main() {
  const client = new MeiliSearch({ host, apiKey });
  const data = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
  try {
    const idx = await client.createIndex(indexName, { primaryKey: 'id' }).catch(()=>client.index(indexName));
    const index = client.index(indexName);
    const task = await index.updateSettings({
      searchableAttributes: ['title','content','tags'],
      displayedAttributes: ['id','title','content','url','date','tags'],
      filterableAttributes: ['tags','date'],
      sortableAttributes: ['date']
    });
    await client.waitForTask(task.taskUid || task.uid || task.taskId);
    const t2 = await index.addDocuments(data);
    await client.waitForTask(t2.taskUid || t2.uid || t2.taskId);
    const stats = await index.getStats();
    console.log(JSON.stringify({ inserted: data.length, index: indexName, numberOfDocuments: stats.numberOfDocuments }, null, 2));
  } catch (e) {
    console.error('Indexing failed:', e && e.message || e);
    process.exit(1);
  }
}

if (require.main === module) main();
