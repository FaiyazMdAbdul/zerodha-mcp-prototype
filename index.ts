import { placeOrder,getHoldings } from "./trade";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "zerodha-mcp",
  version: "1.0.0",
  description: "Zerodha MCP Server",
});

//Add two integers
server.tool("add-two-numbers",
  {
    a: z.number(),
    b: z.number(),
  },
  async ({ a, b }) => {
    return {
      content: [{ type: "text", text: "The sum of " + a + " and " + b + " is " + (a + b) }]
    };
  }
);

server.tool("buy-sell-stock",
  {
    tradingsymbol: z.string(),
    quantity: z.number(),
    transaction: z.enum(["BUY", "SELL"]),
  },
  async ({ tradingsymbol, quantity, transaction }) => {
     placeOrder(tradingsymbol, quantity, transaction);
    return {
      content: [{ type: "text", text: "The order for " + tradingsymbol + " with quantity " + quantity + " and transaction " + transaction + " has been placed" }]
    };
  }
);

server.tool("get-all-holdings",
  {
  },
  async () => {
    return {
      content: [{ type: "text", text: "The holdings are " + await getHoldings() }]
    };
  }
);

const transport =  new StdioServerTransport();
await server.connect(transport);
//placeOrder("ITC", 1, "BUY");