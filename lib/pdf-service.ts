import { jsPDF } from "jspdf";
import { Order } from "./mock-db";

export function generateOrderPdf(order: Order, shopName = "Sharma Hardware & Electricals"): jsPDF {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // Header Background
  doc.setFillColor(15, 23, 42); // Slate 900
  doc.rect(0, 0, 210, 40, "F");

  // Shop Name & Branding
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(shopName, 14, 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text("Official Estimate & Tax Invoice | Powered by Flow Pulse", 14, 25);
  doc.text("GSTIN: 29AABCS1429B1Z8 | Ph: +91 98450 00000", 14, 31);

  // Invoice Details Block
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(`INVOICE: ${order.orderNumber}`, 14, 50);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`Date & Time: ${order.timestamp}`, 14, 56);
  doc.text(`Channel: ${order.channel.replace("_", " ")}`, 14, 62);
  doc.text(`Delivery: ${order.logistics.replace("_", " ")}`, 14, 68);

  // Customer Info (Right side)
  doc.setFont("helvetica", "bold");
  doc.text("Billed To:", 130, 50);
  doc.setFont("helvetica", "normal");
  doc.text(order.customerName, 130, 56);
  doc.text(order.customerPhone, 130, 62);
  doc.text(`Status: ${order.status}`, 130, 68);

  // Table Header
  const tableY = 78;
  doc.setFillColor(241, 245, 249);
  doc.rect(14, tableY, 182, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);

  doc.text("Item Description", 18, tableY + 5.5);
  doc.text("Qty", 110, tableY + 5.5);
  doc.text("Rate (Rs)", 135, tableY + 5.5);
  doc.text("Total (Rs)", 168, tableY + 5.5);

  // Table Rows
  let curY = tableY + 14;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(30, 41, 59);

  order.items.forEach((item) => {
    doc.text(item.productName, 18, curY);
    doc.text(String(item.quantity), 112, curY);
    doc.text(`Rs ${item.unitPrice.toFixed(2)}`, 135, curY);
    doc.text(`Rs ${item.total.toFixed(2)}`, 168, curY);
    curY += 8;
  });

  // Divider Line
  doc.setDrawColor(226, 232, 240);
  doc.line(14, curY + 2, 196, curY + 2);
  curY += 10;

  // Total Summary Block
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Total Amount Payable:", 115, curY);
  doc.text(`Rs ${order.totalAmount.toFixed(2)}`, 168, curY);
  curY += 7;

  if (order.balanceDue > 0) {
    doc.setTextColor(220, 38, 38);
    doc.text("Balance Due on Delivery:", 115, curY);
    doc.text(`Rs ${order.balanceDue.toFixed(2)}`, 168, curY);
    curY += 7;
  }

  // Payment Block (UPI Pay Simulation)
  curY += 8;
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.rect(14, curY, 182, 32, "FD");

  doc.setTextColor(22, 101, 52);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Pay Instantly via UPI (PhonePe / GPay / Paytm)", 20, curY + 8);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(21, 128, 61);
  doc.text(`UPI VPA: sharmahardware@icici | Ref Order: ${order.orderNumber}`, 20, curY + 15);
  doc.text(`Click or Scan to Pay: https://upi.pay.flowpulse.app/${order.id}`, 20, curY + 22);

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text("Thank you for your business! Goods once sold can be returned within 7 days.", 14, 280);

  return doc;
}
