# NEAR Social Graph Explorer

MCP Server for exploring NEAR's social graph, enabling Claude to query following/followers relationships, posts, comments, and social interactions on NEAR Social.

## Features

- 🔍 **Get Following**: Fetch the list of users a given user is following
- 👥 **Get Followers**: Fetch the list of users who follow a given user
- 📝 **Get Posts**: Retrieve recent posts from a specific user
- 🔎 **Search Posts**: Search for posts containing a keyword or hashtag
- 🧑‍💼 **Get User Profile**: Fetch detailed profile information of a NEAR user

## Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/near-social-graph-explorer.git
cd near-social-graph-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

## Usage

Start the MCP server:
```bash
npm start
```

The server will start on `http://localhost:3000` by default.

### API Endpoints

- `GET /` - Health check
- `POST /tools` - Execute tools (used by MCP clients)

### Example Requests

#### Get Following
```json
{
  "tool": "getFollowing",
  "args": {
    "userId": "alice.near"
  }
}
```

#### Search Posts
```json
{
  "tool": "searchPosts",
  "args": {
    "query": "DeFi",
    "limit": 5
  }
}
```

#### Get User Profile
```json
{
  "tool": "getUserProfile",
  "args": {
    "userId": "bob.near"
  }
}
```

## Examples

### 1. Who does alice.near follow?
```json
{
  "tool": "getFollowing",
  "args": {
    "userId": "alice.near"
  }
}
```

### 2. Show me recent posts about DeFi
```json
{
  "tool": "searchPosts",
  "args": {
    "query": "DeFi",
    "limit": 10
  }
}
```

### 3. Get profile of user bob.near
```json
{
  "tool": "getUserProfile",
  "args": {
    "userId": "bob.near"
  }
}
```

## License

MIT License

Copyright (c) 2025 NEAR Social Graph Explorer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
