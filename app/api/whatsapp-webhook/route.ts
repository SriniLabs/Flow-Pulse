import { NextResponse } from "next/server";
import { initialProducts } from "@/lib/mock-db";

function sanitizeString(str: unknown, maxLen = 500): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/[<>'"`;]/g, "")
    .trim()
    .slice(0, maxLen);
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let incomingText = "";
    let senderPhone = "";
    let mediaUrl = "";

    // Parse Twilio urlencoded body OR JSON payload safely
    if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await req.formData();
      incomingText = sanitizeString(formData.get("Body"), 500);
      senderPhone = sanitizeString(formData.get("From"), 50);
      mediaUrl = sanitizeString(formData.get("MediaUrl0"), 200);
    } else {
      const json = await req.json();
      incomingText = sanitizeString(json?.Body || json?.text || json?.message, 500);
      senderPhone = sanitizeString(json?.From || json?.from || json?.phone, 50);
      mediaUrl = sanitizeString(json?.MediaUrl0 || json?.mediaUrl, 200);
    }

    const lower = incomingText.toLowerCase();

    // 1. If voice note URL provided
    if (mediaUrl && !incomingText) {
      incomingText = "Voice note received: parsing audio with speech engine...";
    }

    // 2. Logic Check
    let responseText = "";

    if (!incomingText.trim()) {
      responseText = `Namaste! Main Flow Pulse Assistant hoon.\n\nAap mujhe audio voice note ya text bhej sakte hain. Jaise:\n- "Sharma ji ko 10 bag cement 5% discount pe quote bhejo"\n- "Chai wale ko 60 rupaye diya"`;
    } else if (lower.includes("chai") || lower.includes("galla") || lower.includes("petty")) {
      responseText = `*Galla / Cash Drawer Updated:*\n- Expense: Rs. 60 logged for Tea\n- Category: Petty Cash\n- Cash drawer balance reconciled!`;
    } else if (lower.includes("rate") || lower.includes("stock") || lower.includes("wire") || lower.includes("cement") || lower.includes("bag") || lower.includes("bori")) {
      let qty = 10;
      const qtyMatch = lower.match(/(\d+)/);
      if (qtyMatch && qtyMatch[1]) {
        const parsed = parseInt(qtyMatch[1], 10);
        if (!isNaN(parsed) && parsed > 0 && parsed <= 1000) qty = parsed;
      }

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
        warning = `\n*Margin Guard Alert:* Discount breaches floor price (Rs. ${item.floorPrice}). Adjusted to floor price to protect margin.`;
      }

      const total = unitPrice * qty;
      const margin = (((total - (item.wholesaleCost * qty)) / total) * 100).toFixed(1);

      responseText = `*PRE-FLIGHT QUOTE REVIEW:*\n--------------------------------\n*Item:* ${qty}x ${item.name}\n*Unit Price:* Rs. ${unitPrice.toFixed(0)} (Cost: Rs. ${item.wholesaleCost})\n*Net Margin:* ${margin}%\n*Total Amount:* Rs. ${total.toFixed(0)}${warning}\n\n*Payment Link:* https://upi.pay.flowpulse.app/FP-${Math.floor(100 + Math.random() * 900)}\n\n*Reply:*\n1. Send Official PDF to Customer WhatsApp\n2. Cancel Quote`;
    } else if (lower === "1" || lower.includes("send") || lower.includes("haan")) {
      responseText = `*Quote Dispatched!* The official GST estimate PDF and UPI QR code have been sent directly to the customer's WhatsApp.`;
    } else {
      responseText = `Namaste! Aapka message mil gaya: "${incomingText}"\n\nAap kisi bhi item ka rate ya estimate voice mein bol sakte hain, jaise:\n"Sharma ji ko 10 bori cement ka estimate bhejo".`;
    }

    if (contentType.includes("application/x-www-form-urlencoded")) {
      const escapedMsg = responseText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const twiml = `<?xml version="1.0" encoding="UTF-8"?>\n<Response>\n  <Message>${escapedMsg}</Message>\n</Response>`;
      return new Response(twiml, {
        headers: { "Content-Type": "text/xml" },
      });
    }

    return NextResponse.json({
      success: true,
      reply: responseText,
      sender: senderPhone,
    });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: "WhatsApp webhook processing failed safely." },
      { status: 500 }
    );
  }
}
