import { Tool } from '@mcp-tools/mcp-server';
import { NearClient } from '../../near-client';
import { formatMarkdown } from '../../utils/formatMarkdown';
import { Post } from '../../types';

export const searchPosts: Tool = {
  name: 'searchPosts',
  description: 'Search for posts containing a specific keyword or hashtag on NEAR Social',
  parameters: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: 'Keyword or hashtag to search for',
      },
      limit: {
        type: 'integer',
        description: 'Maximum number of results to return',
        default: 10,
      },
    },
    required: ['query'],
  },
  execute: async (args) => {
    const { query, limit = 10 } = args;
    const nearClient = new NearClient();

    try {
      // Call the search_posts method on social.near contract
      const rawResults = await nearClient.viewFunction(
        'social.near',
        'search_posts',
        { query, limit }
      );

      // Map raw results to formatted markdown
      const results = (rawResults || []).map((post: Post) => formatMarkdown(post));

      // Return the response with formatted results
      return { results };
    } catch (error) {
      console.error(`Error searching posts for query "${query}":`, error);
      throw new Error(`Failed to search posts for "${query}": ${error instanceof Error ? error.message : String(error)}`);
    }
  },
};
