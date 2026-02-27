import { Tool } from '@mcp-tools/mcp-server';
import { NearClient } from '../../near-client';

export const getFollowers: Tool = {
  name: 'getFollowers',
  description: 'Fetch the list of users who follow a given user on NEAR Social',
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
      // Call the get_followers method on social.near contract
      const followers = await nearClient.viewFunction(
        'social.near',
        'get_followers',
        { account_id: userId }
      );

      // Return the response with the followers list
      return { followers: followers || [] };
    } catch (error) {
      console.error(`Error fetching followers for ${userId}:`, error);
      throw new Error(`Failed to fetch followers list for ${userId}: ${error instanceof Error ? error.message : String(error)}`);
    }
  },
};
