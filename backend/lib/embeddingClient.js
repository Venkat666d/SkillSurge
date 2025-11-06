async function embedText(text) {
  // Placeholder: return a deterministic small vector
  const sum = Array.from(text || '').reduce((a, c) => a + c.charCodeAt(0), 0);
  return [sum % 97, sum % 193, sum % 389];
}

module.exports = { embedText };



