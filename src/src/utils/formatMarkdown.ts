import { Post } from '../types';

export function formatMarkdown(post: Post): string {
  const author = post.author || 'Unknown';
  const content = post.content || '';
  const tags = post.tags && post.tags.length > 0 ? `#${post.tags.join(' #')}` : '';
  const timestamp = post.timestamp ? new Date(post.timestamp).toLocaleString() : 'Unknown time';

  let markdown = `## ${author}\n`;
  markdown += `*Published: ${timestamp}*\n\n`;
  markdown += `${content}\n\n`;
  
  if (tags) {
    markdown += `**Tags:** ${tags}\n`;
  }

  return markdown;
}
