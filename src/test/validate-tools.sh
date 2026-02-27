#!/bin/bash

# Test all tools via mcp client with valid inputs and edge cases
# Target file: test/validate-tools.sh

set -e

echo "Starting MCP tool validation tests..."

# Define test parameters
SERVER_URL="http://localhost:3000"
TEST_USER="alice.near"
INVALID_USER="nonexistentuser.near"
EMPTY_USER=""
TEST_HASHTAG="#DeFi"
EMPTY_QUERY=""

# Helper function to run mcp client command and capture output
run_test() {
  local tool_name="$1"
  local args="$2"
  local test_description="$3"
  
  echo "Testing: $test_description"
  echo "Tool: $tool_name"
  echo "Args: $args"
  
  # Run the mcp client command
  local result
  if result=$(curl -s -w "\n%{http_code}" -X POST "$SERVER_URL/tools" \
    -H "Content-Type: application/json" \
    -d "{\"tool\": \"$tool_name\", \"args\": $args}" 2>/dev/null); then
    
    local http_code=$(echo "$result" | tail -n1)
    local response_body=$(echo "$result" | head -n -1)
    
    # Check HTTP status
    if [ "$http_code" -ne 200 ]; then
      echo "❌ HTTP $http_code error"
      echo "Response: $response_body"
      return 1
    fi
    
    # Check if response is valid JSON
    if ! echo "$response_body" | python3 -m json.tool >/dev/null 2>&1; then
      echo "❌ Invalid JSON response"
      echo "Response: $response_body"
      return 1
    fi
    
    # Additional validation based on tool type
    case "$tool_name" in
      "getUserProfile"|"getFollowing"|"getFollowers"|"getPosts")
        # Check for expected top-level keys
        if ! echo "$response_body" | grep -q '"userId"' && \
           ! echo "$response_body" | grep -q '"following"' && \
           ! echo "$response_body" | grep -q '"followers"' && \
           ! echo "$response_body" | grep -q '"posts"'; then
          echo "❌ Missing expected response keys"
          echo "Response: $response_body"
          return 1
        fi
        ;;
      "searchPosts")
        # Check for results array
        if ! echo "$response_body" | grep -q '"results"'; then
          echo "❌ Missing 'results' key"
          echo "Response: $response_body"
          return 1
        fi
        ;;
    esac
    
    echo "✅ Success: $test_description"
  else
    echo "❌ Command failed to execute"
    return 1
  fi
}

# Test 1: Valid user profile
echo "=== Test 1: Valid user profile ==="
run_test "getUserProfile" "{\"userId\": \"$TEST_USER\"}" "Get profile of valid user"

# Test 2: Valid following list
echo "=== Test 2: Valid following list ==="
run_test "getFollowing" "{\"userId\": \"$TEST_USER\"}" "Get following list of valid user"

# Test 3: Valid followers list
echo "=== Test 3: Valid followers list ==="
run_test "getFollowers" "{\"userId\": \"$TEST_USER\"}" "Get followers list of valid user"

# Test 4: Valid posts
echo "=== Test 4: Valid posts ==="
run_test "getPosts" "{\"userId\": \"$TEST_USER\", \"limit\": 5}" "Get recent posts from valid user"

# Test 5: Valid search
echo "=== Test 5: Valid search ==="
run_test "searchPosts" "{\"query\": \"$TEST_HASHTAG\", \"limit\": 5}" "Search posts with valid hashtag"

# Test 6: Empty username (edge case)
echo "=== Test 6: Empty username (edge case) ==="
run_test "getUserProfile" "{\"userId\": \"$EMPTY_USER\"}" "Get profile with empty username"

# Test 7: Invalid username (edge case)
echo "=== Test 7: Invalid username (edge case) ==="
run_test "getUserProfile" "{\"userId\": \"$INVALID_USER\"}" "Get profile with invalid username"

# Test 8: Empty search query (edge case)
echo "=== Test 8: Empty search query (edge case) ==="
run_test "searchPosts" "{\"query\": \"$EMPTY_QUERY\", \"limit\": 5}" "Search with empty query"

# Test 9: Zero limit (edge case)
echo "=== Test 9: Zero limit (edge case) ==="
run_test "getPosts" "{\"userId\": \"$TEST_USER\", \"limit\": 0}" "Get posts with zero limit"

# Test 10: Large limit (edge case)
echo "=== Test 10: Large limit (edge case) ==="
run_test "getPosts" "{\"userId\": \"$TEST_USER\", \"limit\": 100}" "Get posts with large limit"

echo "=== All tests completed ==="
