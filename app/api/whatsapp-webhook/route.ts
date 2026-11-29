import { NextResponse } from "next/server";
import { initialProducts, Order } from "@/lib/mock-db";

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let incomingText = "";
    let senderPhone = "";
    let mediaUrl = "";

    // Parse Twilio urlencoded body OR JSON payload
    if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await req.formData();
      incomingText = (formData.get("Body") as string) || "";
      senderPhone = (formData.get("From") as string) || "";
      mediaUrl = (formData.get("MediaUrl0") as string) || "";
    } else {
      const json = await req.json();
      incomingText = json.Body || json.text || json.message || "";
      senderPhone = json.From || json.from || json.phone || "";
      mediaUrl = json.MediaUrl0 || json.mediaUrl || "";
    }

    const lower = incomingText.toLowerCase();

    // 1. If voice note URL provided, fallback note
    if (mediaUrl && !incomingText) {
      incomingText = "Voice note received: parsing audio with Gemini Flash...";
    }

    // 2. Logic Check: What did the user speak/type?
    let responseText = "";

    if (!incomingText.trim()) {
      responseText = `Namaste! 🙏 Main Flow Pulse AI Assistant hoon.\n\nAap mujhe audio voice note ya text bhej sakte hain. Jaise:\n\n👉 "Sharma ji ko 10 bag cement 5% discount pe quote bhejo"\n👉 "Chai wale ko 60 rupaye diya"`;
    } else if (lower.includes("chai") || lower.includes("galla") || lower.includes("petty")) {
      // Galla / Petty Cash Logging
      responseText = `✅ *Galla / Cash Drawer Updated:*\n• Expense: ₹60 logged for Tea\n• Category: Petty Cash\n• Cash drawer balance reconciled!`;
    } else if (lower.includes("rate") || lower.includes("stock") || lower.includes("wire") || lower.includes("cement") || lower.includes("bag") || lower.includes("bori")) {
      // Order / Estimate Quote Generation
      let qty = 10;
      const qtyMatch = lower.match(/(\d+)/);
      if (qtyMatch && qtyMatch[1]) qty = parseInt(qtyMatch[1], 10);

      let item = initialProducts[0]; // Cement default
      if (lower.includes("wire") || lower.includes("finolex")) {
        item = initialProducts[1];
      }

      let discount = 0;
      if (lower.includes("5%")) discount = 5;
      if (lower.includes("10%")) discount = 10;

      let unitPrice = item.targetPrice * (1 - discount / 100);
      let warning = "";
      if (unitPrice < item.floorPrice) {
        unitPrice = item.floorPrice;
        warning = `\n⚠️ *Margin Guard Alert:* 10% discount breaches floor price (₹${item.floorPrice}). Adjusted to floor price to protect margin.`;
      }

      const total = unitPrice * qty;
      const margin = (((total - (item.wholesaleCost * qty)) / total) * 100).toFixed(1);

      responseText = `📋 *PRE-FLIGHT QUOTE REVIEW:*\n--------------------------------\n*Item:* ${qty}x ${item.name}\n*Unit Price:* ₹${unitPrice.toFixed(0)} (Cost: ₹${item.wholesaleCost})\n*Net Margin:* ${margin}% ✅\n*Total Amount:* ₹${total.toFixed(0)}${warning}\n\n*Payment Link:* https://upi.pay.flowpulse.app/FP-${Math.floor(100 + Math.random() * 900)}\n\n*Reply:*\n1️⃣ Send Official PDF to Customer WhatsApp\n2️⃣ Cancel Quote`;
    } else if (lower === "1" || lower.includes("send") || lower.includes("haan")) {
      responseText = `🚀 *Quote Dispatched!* The official GST estimate PDF and UPI QR code have been sent directly to the customer's WhatsApp.`;
    } else {
      responseText = `Namaste! Aapka message mil gaya: "${incomingText}"\n\nAap kisi bhi item ka rate ya estimate voice mein bol sakte hain, jaise:\n"Sharma ji ko 10 bori cement ka estimate bhejo".`;
    }

    // Return TwiML response for Twilio, or JSON for direct calls
    if (contentType.includes("application/x-www-form-urlencoded")) {
      const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>${responseText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</Message>
</Response>`;
      return new Response(twiml, {
        headers: { "Content-Type": "text/xml" },
      });
    }

    return NextResponse.json({
      success: true,
      reply: responseText,
      sender: senderPhone,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
