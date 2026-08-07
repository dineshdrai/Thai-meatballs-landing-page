import { google } from "googleapis";
import type { Order } from "./order";
export async function appendOrderToSheet(order: Order) {
  const { GOOGLE_SHEET_ID, GOOGLE_SHEET_TAB_NAME, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY } = process.env;
  if (!GOOGLE_SHEET_ID || !GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY) throw new Error("Google Sheets is not configured. Add the required Google environment variables.");
  const auth = new google.auth.JWT({ email: GOOGLE_SERVICE_ACCOUNT_EMAIL, key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"), scopes: ["https://www.googleapis.com/auth/spreadsheets"] });
  const sheets = google.sheets({ version: "v4", auth });
  const values = [[order.orderId, order.dateTime, order.customerName, order.phone, order.email, order.location, order.productName, order.quantity, order.pricePerPiece, order.totalPrice, order.paymentMethod, order.orderStatus, order.notes]];
  await sheets.spreadsheets.values.append({ spreadsheetId: GOOGLE_SHEET_ID, range: `'${GOOGLE_SHEET_TAB_NAME || "sheet 1"}'!A:M`, valueInputOption: "USER_ENTERED", requestBody: { values } });
}
