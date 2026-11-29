import { NextResponse } from "next/server";
import { initialProducts, initialCustomers, initialOrders, Order, OrderItem } from "@/lib/mock-db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { transcript, customerHint, channel = "WHATSAPP_VOICE" } = body;

    if (!transcript) {
      return NextResponse.json({ error: "No voice transcript provided" }, { status: 400 });
    }

    const lowerText = transcript.toLowerCase();

    // 1. UOM Normalization (Indian Vernacular -> Canonical)
    // bori/katta -> 50kg bag, lachhi/bundle -> bundle, dibba -> 1L, balti -> 20L
    let detectedQty = 1;
    const qtyMatch = lowerText.match(/(\d+)\s*(bag|bori|katta|bundle|roll|lachhi|dibba|balti|piece|box|cup|plate)?/);
    if (qtyMatch && qtyMatch[1]) {
      detectedQty = parseInt(qtyMatch[1], 10);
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
        matchedProduct = initialProducts[0]; // fallback
      }
    }

    // 3. Discount Extraction
    let discountPercent = 0;
    const discMatch = lowerText.match(/(\d+)\s*%\s*(discount|kam|off)?/);
    if (discMatch && discMatch[1]) {
      discountPercent = parseFloat(discMatch[1]);
    }

    // 4. Calculate Margin & Safe Pricing
    let unitPrice = matchedProduct.targetPrice;
    if (discountPercent > 0) {
      unitPrice = unitPrice * (1 - discountPercent / 100);
    }

    // Margin Alert Check (Safety Guard)
    let marginWarning = false;
    let marginWarningMsg = "";
    if (unitPrice < matchedProduct.floorPrice) {
      marginWarning = true;
      marginWarningMsg = `Warning: Wholesale cost is Rs ${matchedProduct.wholesaleCost}. Quoting Rs ${unitPrice.toFixed(0)} breaches minimum floor price (Rs ${matchedProduct.floorPrice}). Adjusted to safe floor.`;
      unitPrice = matchedProduct.floorPrice;
    }

    const total = unitPrice * detectedQty;
    const costTotal = matchedProduct.wholesaleCost * detectedQty;
    const marginAmount = total - costTotal;
    const marginPercent = ((marginAmount / total) * 100);

    // 5. Contact Sync & Phonebook Lookup
    let customerName = customerHint || "Walk-in Customer";
    let customerPhone = "+91 98450 12345";
    let contactMatched = false;

    // Check against initialCustomers or custom phone patterns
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

    // Friendly AI PA Conversational Response:
    let paResponse = `Haan ji bhaiya! Maine ${customerName} ka number phone contacts se sync kar liya (${customerPhone}). ${detectedQty} ${matchedProduct.name} ka estimate ready hai, total Rs ${total.toFixed(0)} hua.`;
    if (marginWarning) {
      paResponse += ` Dhyan rahe, wholesale cost Rs ${matchedProduct.wholesaleCost} hai, isliye discount ko safe floor price pe rakh diya hai taaki dukaan ka nuksaan na ho.`;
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
        raw: transcript,
        detectedQty,
        productName: matchedProduct.name,
        discountApplied: `${discountPercent}%`,
        finalUnitPrice: unitPrice,
        marginPercent: `${marginPercent.toFixed(1)}%`,
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Voice processing failed" }, { status: 500 });
  }
}
