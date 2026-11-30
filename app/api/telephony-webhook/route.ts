import { NextResponse } from "next/server";
import { initialProducts, Order } from "@/lib/mock-db";

// Security helper: sanitize plain text input
function sanitizeInput(str: unknown, maxLen = 300): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/[<>'"`;]/g, "")
    .trim()
    .slice(0, maxLen);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const callerPhone = sanitizeInput(body?.callerPhone, 30) || "+91 98450 77889";
    const callerText = sanitizeInput(body?.callerText, 500) || "Bhaiya Finolex 2.5 wire aur 10 bori cement chahiye";

    const lower = callerText.toLowerCase();

    // 1. Intent Classification
    if (lower.includes("loan") || lower.includes("credit card") || lower.includes("insurance")) {
      return NextResponse.json({
        intent: "SPAM",
        action: "AUTO_HANGUP",
        audioResponse: "Humein abhi kisi loan ya credit card ki requirement nahi hai. Dhanyawaad.",
        notificationToOwner: null,
      });
    }

    if (lower.includes("papa") || lower.includes("mummy") || lower.includes("ghar kab")) {
      return NextResponse.json({
        intent: "PERSONAL_FAMILY",
        action: "URGENT_ALERT",
        audioResponse: "Sharma ji abhi counter par customer attend kar rahe hain. Main unhe turant message bhejta hoon.",
        notificationToOwner: `🚨 Urgent Personal Call from ${callerPhone}: Family asking to call back.`,
      });
    }

    if (lower.includes("tempo") || lower.includes("truck") || lower.includes("maal leke")) {
      return NextResponse.json({
        intent: "DELIVERY_LOGISTICS",
        action: "ALERT_OWNER",
        audioResponse: "Theek hai bhaiya, gaadi dukaan ke baahar khadi kijiye, main staff ko bhejta hoon unload karne.",
        notificationToOwner: `🚚 Supplier delivery tempo has arrived outside the store from ${callerPhone}.`,
      });
    }

    // 2. Customer Order Flow
    let substitutePitched = false;
    let spokenReply = "";
    let orderedItem = initialProducts[0]; // Cement default

    if (lower.includes("finolex") || lower.includes("wire")) {
      orderedItem = initialProducts[1]; // Finolex Wire
      if (orderedItem.stock <= 2) {
        substitutePitched = true;
        const alt = initialProducts[2]; // Polycab Wire
        spokenReply = `Namaste! Finolex wire abhi sirf 2 bundle bacha hai. Lekin Polycab 2.5 same copper quality mein available hai aur Rs 40 sasta bhi padega (Rs ${alt.targetPrice} per bundle). Wo confirm kar doon?`;
      }
    }

    if (!substitutePitched) {
      // Normal Order
      spokenReply = `Namaste! Sharma Hardware mein swagat hai. Birla White cement stock mein hai, rate Rs ${orderedItem.targetPrice} per bag padega. Total 10 bag ka Rs ${orderedItem.targetPrice * 10}. Maine WhatsApp pe invoice aur payment link bhej diya hai!`;
    }

    const newOrder: Order = {
      id: `call_${Date.now()}`,
      orderNumber: `FP-CALL-${Math.floor(100 + Math.random() * 900)}`,
      customerName: "New Contractor (Caller)",
      customerPhone: callerPhone,
      channel: "INBOUND_CALL",
      status: "CONFIRMED",
      items: [
        {
          productId: orderedItem.id,
          productName: orderedItem.name,
          quantity: 10,
          unitPrice: orderedItem.targetPrice,
          costPrice: orderedItem.wholesaleCost,
          total: orderedItem.targetPrice * 10,
          marginPercent: 12.8,
        }
      ],
      totalAmount: orderedItem.targetPrice * 10,
      paidAmount: 0,
      balanceDue: orderedItem.targetPrice * 10,
      marginAverage: 12.8,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      logistics: "SITE_DELIVERY",
    };

    return NextResponse.json({
      intent: "CUSTOMER_ORDER",
      action: "ORDER_BOOKED_AND_WHATSAPP_SENT",
      substitutePitched,
      audioResponse: spokenReply,
      order: newOrder,
      notificationToOwner: `🔔 New Order captured via Call from ${callerPhone}: 10x ${orderedItem.name} (Rs ${orderedItem.targetPrice * 10}). WhatsApp invoice dispatched!`,
    });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: "Telephony webhook processing failed safely." },
      { status: 500 }
    );
  }
}
