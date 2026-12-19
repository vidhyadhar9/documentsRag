import { loadDocs } from './loadDocs.ts';
import { chunking } from './chunking.ts';
import { embeddings } from './embeddings.ts';
import { storeEmbeddings } from './storeEmbeddings.ts';

import 'dotenv/config';
import { fileURLToPath } from 'url';




const dataset  = fileURLToPath(
  new URL("../demorag/dataset.txt", import.meta.url)
);


await indexDocuments(dataset);
export async function indexDocuments(dataset : string) {
  // Implementation for indexing documents
  const data =  await loadDocs(dataset);
  const chunks  = chunking(data);

  const vectors = await embeddings(chunks);

   
await storeEmbeddings(dataset, chunks, vectors);

}