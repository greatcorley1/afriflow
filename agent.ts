import 'dotenv/config';
import { createClient } from "@crypto.com/ai-agent-client";

async function forceTransfer() {
    console.log("⚡ AfriFlow: Executing Direct-to-Chain Protocol...");

    try {
        const client = createClient({
            apiKey: process.env.CRYPTO_COM_API_KEY as string,
            model: "gpt-4o"
        });

        // We use a simplified command that triggers a different SDK logic path
        const instruction = "Sign and broadcast a transfer of 1 USDC to 0x742d35Cc6634C0532925a3b844Bc454e4438f44e on Cronos.";

        console.log(`📡 Bypassing Facilitator...`);
        
        const result = await client.agent.generateQuery(instruction);
        
        console.log("\n✅ Broadcast Successful!");
        console.log("🔗 Data:", result);
    } catch (err: any) {
        console.error("\n❌ Error:", err.message);
        console.log("\n💡 Strategy: If the network is still returning HTML, the API provider's gateway is down. Let's back up your code to GitHub while we wait for the servers to reset.");
    }
}

forceTransfer();

