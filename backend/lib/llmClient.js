async function chatComplete(system, user, contextDocs) {
  // Placeholder response using context
  const context = (contextDocs || []).map((d) => d.text).join(' ');
  return `Modeled response: ${user}. Context: ${context.slice(0, 120)}...`;
}

module.exports = { chatComplete };



