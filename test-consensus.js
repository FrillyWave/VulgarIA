import { buildConsensus, articleIdToDbId } from './backend/utils/articleConsensus.js';

// Test consensus building
const mockComments = [
  { id: 1, content: 'Excellente preuve scientifique, d\'accord avec les résultats', created_at: new Date().toISOString() },
  { id: 2, content: 'Les données sont solides et bien validées', created_at: new Date().toISOString() },
  { id: 3, content: 'Je suis un peu sceptique sur les conclusions', created_at: new Date().toISOString() },
];

console.log('Testing CRISPR consensus (a1)...');
const consensus1 = buildConsensus('a1', mockComments);
console.log(JSON.stringify(consensus1, null, 2));

console.log('\n\nTesting article ID mapping...');
console.log('a1 ->', articleIdToDbId('a1'));
console.log('a12 ->', articleIdToDbId('a12'));
console.log('xyz ->', articleIdToDbId('xyz'));
