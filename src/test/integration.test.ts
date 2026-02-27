import { execSync } from 'child_process';
import { expect } from 'jest';

describe('Integration Test: MCP Server Latency', () => {
  const serverUrl = 'http://localhost:3000';
  const testTool = 'getFollowing';
  const testArgs = JSON.stringify({ userId: 'alice.near' });

  it('should respond with latency under 500ms', () => {
    const start = Date.now();

    // Use curl to call the MCP server
    const command = `curl -s -w "%{time_total}" -X POST ${serverUrl}/tools -H "Content-Type: application/json" -d '{"tool": "${testTool}", "args": ${testArgs}}'`;

    try {
      const output = execSync(command, { encoding: 'utf-8' });
      const responseTime = parseFloat(output.trim());

      const end = Date.now();
      const durationMs = Math.round((end - start) * 1000) / 1000;

      expect(responseTime).toBeLessThan(0.5); // Less than 500ms
      expect(responseTime).toBeGreaterThan(0); // Ensure it's a valid time

      console.log(`Response time: ${responseTime * 1000}ms`);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Curl command failed:', error.message);
      }
      throw error;
    }
  });
});
