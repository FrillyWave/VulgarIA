export const extractKeywords = (text) => {
  if (!text) return [];

  const stopWords = [
    'the', 'and', 'of', 'to', 'a',
    'le', 'la', 'les', 'de', 'des'
  ];

  return text
    .toLowerCase()
    .replace(/[.,!?]/g, '')
    .split(' ')
    .filter(word =>
      word.length > 4 &&
      !stopWords.includes(word)
    )
    .slice(0, 15);
};