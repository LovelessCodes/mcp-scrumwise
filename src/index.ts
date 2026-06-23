#!/usr/bin/env bun

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { ScrumwiseClient } from "./client";
import { ALL_TOOLS } from "./tools";

const email = process.env.SCRUMWISE_EMAIL;
const apiKey = process.env.SCRUMWISE_API_KEY;

if (!email || !apiKey) {
  console.error(
    "Required: SCRUMWISE_EMAIL and SCRUMWISE_API_KEY environment variables"
  );
  process.exit(1);
}

const client = new ScrumwiseClient(email, apiKey);
const server = new McpServer(
  {
    name: "mcp-scrumwise",
    version: "0.1.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

for (const tool of ALL_TOOLS) {
  server.registerTool(
    tool.name,
    {
      description: tool.description,
      inputSchema: tool.schema,
    },
    async (_args, _extra) => {
      try {
        const result = await client.callMethod(
          tool.name,
          _args as unknown as Record<string, string | undefined>
        );
        return {
          content: [
            { type: "text" as const, text: JSON.stringify(result, null, 2) },
          ],
        };
      } catch (err) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}

const transport = new StdioServerTransport();
await server.connect(transport);
