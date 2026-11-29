import { NextResponse } from "next/server";
import { initialProducts, initialAlerts } from "@/lib/mock-db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { simulatedInvoiceName = "Supplier_Invoice_Birla_Distributors.jpg" } = body;

    // Simulating Gemini Vision OCR extraction from a paper distributor bill
    const extractedData = {
      supplierName: "Birla & Sons Wholesale Distributors",
      invoiceDate: "22 Nov 2026",
      invoiceNumber: "INV-9921",
      extractedItems: [
        {
          name: "Birla White Cement (50kg)",
          previousCost: 340,
          newWholesaleCost: 355, // Price surge detected!
          quantityReceived: 50,
          priceSurgeDetected: true,
          oldMargin: "12.8%",
          newCalculatedMargin: "8.9%",
          suggestedNewTargetPrice: 405, // Auto-adjusted to maintain healthy 12% margin
        },
        {
          name: "Supreme PVC Pipe 1 inch",
          previousCost: 160,
          newWholesaleCost: 160,
          quantityReceived: 20,
          priceSurgeDetected: false,
          oldMargin: "23.8%",
          newCalculatedMargin: "23.8%",
          suggestedNewTargetPrice: 210,
        }
      ]
    };

    return NextResponse.json({
      success: true,
      message: "1-Shot Distributor Invoice scanned and parsed successfully in 2.1 seconds.",
      extractedData,
      alertGenerated: {
        type: "PRICE_DRIFT",
        title: "Wholesale Price Surge Detected on Cement",
        message: "Birla Cement wholesale cost increased by Rs 15 (Rs 340 -> Rs 355). Suggested retail target price adjusted to Rs 405 to protect 12% margin.",
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
