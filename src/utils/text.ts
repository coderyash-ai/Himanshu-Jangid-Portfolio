/**
 * Strips all Markdown formatting, asterisks, bolding, headings, and table syntax
 * to ensure pure plain text rendering in the AI terminal.
 */
export function toPurePlainText(input: string): string {
  if (!input) return '';

  let text = input;

  // Remove bold/italic asterisks (e.g. **bold**, *italic*)
  text = text.replace(/\*\*(.*?)\*\*/g, '$1');
  text = text.replace(/\*(.*?)\*/g, '$1');
  text = text.replace(/__(.*?)__/g, '$1');
  text = text.replace(/_(.*?)_/g, '$1');

  // Remove markdown headers (e.g. ### Header -> Header)
  text = text.replace(/^#{1,6}\s*(.*)$/gm, '$1');

  // Remove horizontal divider rules (---, ***, ___)
  text = text.replace(/^(\s*[-*_]\s*){3,}\s*$/gm, '');

  // Convert markdown links [Label](url) -> Label: url or Label (url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1: $2');

  // Convert markdown table rows into clean plain text
  // e.g. | Layer | Technologies | -> Layer: Technologies
  text = text.replace(/^\|(?:\s*:\s*[-]+\s*:\s*|\s*[-]+\s*\|)+$/gm, ''); // separator row
  text = text.replace(/^\|\s*(.*?)\s*\|\s*(.*?)\s*\|$/gm, (_match, p1, p2) => {
    if (p1.trim().toLowerCase() === 'layer' && p2.trim().toLowerCase().includes('technologies')) {
      return '';
    }
    return `• ${p1.trim()}: ${p2.trim()}`;
  });

  // Remove backticks (`code` or ```code block```)
  text = text.replace(/```[a-z]*\n?/gi, '');
  text = text.replace(/`/g, '');

  // Strip any remaining lone asterisks
  text = text.replace(/\*/g, '•');

  // Collapse multiple blank lines
  text = text.replace(/\n{3,}/g, '\n\n');

  return text.trim();
}
