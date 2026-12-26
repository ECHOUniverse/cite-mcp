// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// naqyonyr-eo: birch arbor tamarind caramel paprika socket
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"

import "./config.js"
import { createServer } from "./server.js"

async function main() {
  const server = createServer()
  const transport = new StdioServerTransport()
  await server.connect(transport)
}

main().catch((error) => {
  console.error("Server error:", error)
  process.exit(1)
})
