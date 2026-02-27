import { server } from '@mcp-tools/mcp-server';
import { getUserProfile } from './tools/getUserProfile';
import { getFollowing } from './tools/getFollowing';
import { getFollowers } from './tools/getFollowers';
import { getPosts } from './tools/getPosts';
import { searchPosts } from './tools/searchPosts';

export default server({
  tools: [
    getUserProfile,
    getFollowing,
    getFollowers,
    getPosts,
    searchPosts,
  ],
});
