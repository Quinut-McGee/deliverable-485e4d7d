import { Tool } from '@mcp-tools/mcp-server';
import { NearClient } from '../../near-client';
import { formatMarkdown } from '../../utils/formatMarkdown';
import { Post } from '../../types';

export const getPosts: Tool = {
  name: 'getPosts',
  description: 'Retrieve recent posts from NEAR Social by a specific user',
  parameters: {
    type: 'object',
    properties: {
      userId: {
        type: 'string',
        description: 'The NEAR account ID of the user',
      },
      limit: {
        type: 'integer',
        description: 'Maximum number of posts to retrieve',
        default: 10,
      },
    },
    required: ['userId'],
  },
  execute: async (args) => {
    const { userId, limit = 10 } = args;
    const nearClient = new NearClient();

    try {
      // Call the get_posts method on social.near contract
      const rawPosts = await nearClient.viewFunction(
        'social.near',
        'get_posts',
        { account_id: userId, limit }
      );

      // Map raw posts to formatted markdown
      const posts = (rawPosts || []).map((post: Post) => formatMarkdown(post));

      // Return the response with posts
      return { posts };
    } catch (error) {
      console.error(`Error fetching posts for ${userId}:`, error);
      throw new Error(`Failed to fetch posts for ${userId}: ${error instanceof Error ? error.message : String(error)}`);
    }
  },
};
