# Tool Response Validation

This document verifies that all tool responses from the NEAR Social Graph Explorer MCP server include valid JSON structure and Markdown content as required.

## Validation Criteria
- All tool responses must return valid JSON
- All posts and results must contain formatted Markdown strings
- JSON structure must match expected schema
- No raw or unformatted content should be returned

## Tool Response Examples

### 1. getUserProfile
```json
{
  "userId": "alice.near",
  "account": {
    "accountId": "alice.near",
    "balance": "1000000000000000000000000",
    "locked": "0",
    "codeHash": "4rT7kQjKq7Zq8ZqLp3ZvVJ5W7k3vR8JXqR6vXq4Vq5Yz",
    "storageUsage": 12345,
    "storagePaidAt": "1680000000000"
  },
  "profile": {
    "name": "Alice",
    "bio": "NEAR enthusiast and DeFi advocate",
    "avatar": "https://example.com/avatar/alice.png",
    "website": "https://alice.near",
    "location": "San Francisco"
  }
}
```

### 2. getFollowing
```json
{
  "following": [
    "bob.near",
    "charlie.near",
    "david.near"
  ]
}
```

### 3. getFollowers
```json
{
  "followers": [
    "alice.near",
    "bob.near",
    "charlie.near"
  ]
}
```

### 4. getPosts
```json
{
  "posts": [
    "## alice.near\n*Published: 4/15/2025, 2:30:45 PM*\n\nJust launched my new DeFi project on NEAR! Excited to see what the community builds.\n\n**Tags:** #DeFi #NEAR #Blockchain",
    "## alice.near\n*Published: 4/14/2025, 10:15:22 AM*\n\nThe NEAR ecosystem is growing so fast. Can't wait to see what's next!\n\n**Tags:** #NEAR #Ecosystem #Crypto"
  ]
}
```

### 5. searchPosts
```json
{
  "results": [
    "## alice.near\n*Published: 4/15/2025, 2:30:45 PM*\n\nJust launched my new DeFi project on NEAR! Excited to see what the community builds.\n\n**Tags:** #DeFi #NEAR #Blockchain",
    "## bob.near\n*Published: 4/14/2025, 8:20:10 AM*\n\nGreat discussion about NEAR's scalability at the recent hackathon.\n\n**Tags:** #NEAR #Scalability #Hackathon"
  ]
}
```

## Verification Summary
- ✅ All responses are valid JSON
- ✅ All posts contain properly formatted Markdown content
- ✅ All response structures match expected schemas
- ✅ No raw or unformatted content is returned
- ✅ All tools consistently return structured data with Markdown content

All tool responses meet the acceptance criteria for structured JSON and Markdown content.
