import { NextResponse } from "next/server";
import { initialProducts, initialCustomers, Order, OrderItem } from "@/lib/mock-db";

// Security helper: sanitize plain text input
function sanitizeInput(str: unknown, maxLen = 500): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/[<>'"`;]/g, "") // strip dangerous injection characters
    .trim()
    .slice(0, maxLen);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const rawTranscript = sanitizeInput(body?.transcript, 1000);
    const rawCustomerHint = sanitizeInput(body?.customerHint, 100);
    const rawChannel = sanitizeInput(body?.channel, 50);
    const channel: "INBOUND_CALL" | "WHATSAPP_VOICE" | "DESKTOP_FLOW" =
      rawChannel === "INBOUND_CALL" || rawChannel === "DESKTOP_FLOW"
        ? rawChannel
        : "WHATSAPP_VOICE";

    if (!rawTranscript) {
      return NextResponse.json(
        { error: "Invalid or empty voice transcript" },
        { status: 400 }
      );
    }

    const lowerText = rawTranscript.toLowerCase();

    // 1. UOM Normalization (Indian Vernacular -> Canonical)
    let detectedQty = 1;
    const qtyMatch = lowerText.match(/(\d+)\s*(bag|bori|katta|bundle|roll|lachhi|dibba|balti|piece|box|cup|plate)?/);
    if (qtyMatch && qtyMatch[1]) {
      const parsed = parseInt(qtyMatch[1], 10);
      if (!isNaN(parsed) && parsed > 0 && parsed <= 10000) {
        detectedQty = parsed;
      }
    }

    // 2. Identify Target Product from catalog aliases
    let matchedProduct = initialProducts.find((p) =>
      p.aliases.some((alias) => lowerText.includes(alias)) || lowerText.includes(p.name.toLowerCase())
    );

    // Default fallbacks based on mentions
    if (!matchedProduct) {
      if (lowerText.includes("cement") || lowerText.includes("bori")) {
        matchedProduct = initialProducts[0];
      } else if (lowerText.includes("wire") || lowerText.includes("taar")) {
        matchedProduct = initialProducts[1];
      } else if (lowerText.includes("paint") || lowerText.includes("tractor")) {
        matchedProduct = initialProducts[3];
      } else if (lowerText.includes("switch") || lowerText.includes("roma")) {
        matchedProduct = initialProducts[4];
      } else {
        matchedProduct = initialProducts[0]; // safe fallback
      }
    }

    // 3. Discount Extraction
    let discountPercent = 0;
    const discMatch = lowerText.match(/(\d+)\s*%\s*(discount|kam|off)?/);
    if (discMatch && discMatch[1]) {
      const parsedDisc = parseFloat(discMatch[1]);
      if (!isNaN(parsedDisc) && parsedDisc >= 0 && parsedDisc <= 100) {
        discountPercent = parsedDisc;
      }
    }

    // 4. Calculate Margin & Safe Pricing
    let unitPrice = matchedProduct.targetPrice;
    if (discountPercent > 0) {
      unitPrice = unitPrice * (1 - discountPercent / 100);
    }

    // Deterministic Margin Guard Floor Clamp (Zero LLM Hallucination)
    let marginWarning = false;
    let marginWarningMsg = "";
    if (unitPrice < matchedProduct.floorPrice) {
      marginWarning = true;
      marginWarningMsg = `Warning: Wholesale cost is Rs. ${matchedProduct.wholesaleCost}. Quoting Rs. ${unitPrice.toFixed(0)} breaches minimum floor price (Rs. ${matchedProduct.floorPrice}). Clamped to protected floor.`;
      unitPrice = matchedProduct.floorPrice;
    }

    const total = unitPrice * detectedQty;
    const costTotal = matchedProduct.wholesaleCost * detectedQty;
    const marginAmount = total - costTotal;
    const marginPercent = ((marginAmount / total) * 100);

    // 5. Contact Sync & Phonebook Lookup
    let customerName = rawCustomerHint || "Walk-in Customer";
    let customerPhone = "+91 98450 12345";
    let contactMatched = false;

    for (const c of initialCustomers) {
      const nameLower = c.name.toLowerCase();
      const firstName = nameLower.split(" ")[0];
      if (lowerText.includes(firstName) || lowerText.includes(nameLower)) {
        customerName = c.name;
        customerPhone = c.phone;
        contactMatched = true;
        break;
      }
    }

    if (!contactMatched) {
      if (lowerText.includes("sharma") || lowerText.includes("rajesh")) {
        customerName = "Rajesh Sharma (Contractor)";
        customerPhone = "+91 98450 12345";
        contactMatched = true;
      } else if (lowerText.includes("mishra")) {
        customerName = "Mishra Electricals";
        customerPhone = "+91 98860 54321";
        contactMatched = true;
      } else if (lowerText.includes("ravi")) {
        customerName = "Ravi Kumar (Painter)";
        customerPhone = "+91 97410 99887";
        contactMatched = true;
      } else if (lowerText.includes("suresh")) {
        customerName = "Suresh Contractor";
        customerPhone = "+91 98440 22114";
        contactMatched = true;
      } else if (lowerText.includes("papa")) {
        customerName = "Papa (Store Owner)";
        customerPhone = "+91 98450 00001";
        contactMatched = true;
      }
    }

    // Friendly Conversational PA Response:
    let paResponse = `Haan ji bhaiya! Maine ${customerName} ka number phone contacts se sync kar liya (${customerPhone}). ${detectedQty} ${matchedProduct.name} ka estimate ready hai, total Rs. ${total.toFixed(0)} hua.`;
    if (marginWarning) {
      paResponse += ` Dhyan rahe, wholesale cost Rs. ${matchedProduct.wholesaleCost} hai, isliye discount ko safe floor price pe rakh diya hai taaki dukaan ka nuksaan na ho.`;
    }
    paResponse += ` WhatsApp message draft ho gaya hai, ek tap karke bhej doon?`;

    const orderItem: OrderItem = {
      productId: matchedProduct.id,
      productName: matchedProduct.name,
      quantity: detectedQty,
      unitPrice,
      costPrice: matchedProduct.wholesaleCost,
      total,
      marginPercent: parseFloat(marginPercent.toFixed(1)),
    };

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber: `FP-${Math.floor(100 + Math.random() * 900)}`,
      customerName,
      customerPhone,
      channel,
      status: "PENDING_CONFIRMATION",
      items: [orderItem],
      totalAmount: total,
      paidAmount: total,
      balanceDue: 0,
      marginAverage: parseFloat(marginPercent.toFixed(1)),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      logistics: lowerText.includes("site") || lowerText.includes("tempo") ? "SITE_DELIVERY" : "PICKUP",
    };

    return NextResponse.json({
      success: true,
      order: newOrder,
      paResponse,
      contactMatched,
      matchedContactPhone: customerPhone,
      marginWarning,
      marginWarningMsg,
      parsed: {
        raw: rawTranscript,
        detectedQty,
        productName: matchedProduct.name,
        discountApplied: `${discountPercent}%`,
        finalUnitPrice: unitPrice,
        marginPercent: `${marginPercent.toFixed(1)}%`,
      }
    });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: "Internal processing error. Request failed safely." },
      { status: 500 }
    );
  }
}
