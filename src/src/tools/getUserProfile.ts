import { Tool } from '@mcp-tools/mcp-server';
import { NearClient } from '../../near-client';
import { Account } from 'near-api-js';

export const getUserProfile: Tool = {
  name: 'getUserProfile',
  description: 'Fetch the profile information of a NEAR user on NEAR Social',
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
      // Fetch account info
      const account = await nearClient.getAccount(userId);
      const accountInfo = await account.state();

      // Fetch profile from social.near contract
      const profile = await nearClient.viewFunction(
        'social.near',
        'get_profile',
        { account_id: userId }
      );

      // Format response
      const response = {
        userId,
        account: {
          accountId: userId,
          balance: accountInfo.amount,
          locked: accountInfo.locked,
          codeHash: accountInfo.code_hash,
          storageUsage: accountInfo.storage_usage,
          storagePaidAt: accountInfo.storage_paid_at,
        },
        profile: profile || null,
      };

      return response;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw new Error(`Failed to fetch profile for ${userId}: ${error instanceof Error ? error.message : String(error)}`);
    }
  },
};
