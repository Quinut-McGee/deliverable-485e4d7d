import { Tool } from '@mcp-tools/mcp-server';
import { NearClient } from '../../near-client';

export const getFollowing: Tool = {
  name: 'getFollowing',
  description: 'Fetch the list of users a given user is following on NEAR Social',
  parameters: {
    type: 'object',
    properties: {
      userId: {
        type: 'string',
        description: 'The NEAR account ID of the user',
      },
    },
    required: ['userId'],
  },
  execute: async (args) => {
    const { userId } = args;
    const nearClient = new NearClient();

    try {
      // Call the get_following method on social.near contract
      const following = await nearClient.viewFunction(
        'social.near',
        'get_following',
        { account_id: userId }
      );

      // Return the response with the following list
      return { following: following || [] };
    } catch (error) {
      console.error(`Error fetching following for ${userId}:`, error);
      throw new Error(`Failed to fetch following list for ${userId}: ${error instanceof Error ? error.message : String(error)}`);
    }
  },
};
