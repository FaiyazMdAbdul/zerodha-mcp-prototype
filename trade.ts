import { KiteConnect } from "kiteconnect";
const accessToken = process.env.ZERODHA_ACCESS_TOKEN!;
const apiKey = process.env.ZERODHA_API_KEY!;

const kc = new KiteConnect({ api_key: apiKey });
kc.setAccessToken(accessToken);

export async function placeOrder(tradingsymbol: string, quantity: number, transaction: "BUY" | "SELL") {
  try {
    const order = await kc.placeOrder("regular", {
        exchange: "NSE",
        tradingsymbol: tradingsymbol,
        quantity: quantity,
        order_type: "MARKET",
        transaction_type: transaction,
        product: "CNC",
      });
      console.log("Order:", order);
  } catch (err) {
    console.error(err);
  }
}

//get all holdings
export async function getHoldings() {
  try {
  
    const holdings = await kc.getHoldings();
    console.log("Holdings:", holdings);
    return holdings;
  } catch (err) {
    console.error(err);
  }
}


