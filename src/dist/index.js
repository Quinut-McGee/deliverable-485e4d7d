"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = void 0;
const mcp_server_1 = require("@mcp-tools/mcp-server");
const getUserProfile_1 = require("./tools/getUserProfile");
const getFollowing_1 = require("./tools/getFollowing");
const getFollowers_1 = require("./tools/getFollowers");
const getPosts_1 = require("./tools/getPosts");
const searchPosts_1 = require("./tools/searchPosts");
const server = (0, mcp_server_1.server)({
    tools: [
        getUserProfile_1.getUserProfile,
        getFollowing_1.getFollowing,
        getFollowers_1.getFollowers,
        getPosts_1.getPosts,
        searchPosts_1.searchPosts,
    ],
});
exports.default = server;
//# sourceMappingURL=index.js.map
