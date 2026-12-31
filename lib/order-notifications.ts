import "server-only";

import { Resend } from "resend";
import type { Order } from "@/types/order";

export async function sendOrderNotification(order: Order): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.AUTH_EMAIL_FROM;
  const configuredRecipients = process.env.ORDER_NOTIFICATION_EMAIL
    ?.split(/[;,]/)
    .map((email) => email.trim())
    .filter(Boolean);
  const adminRecipients = process.env.AUTH_ADMIN_EMAILS
    ?.split(/[;,]/)
    .map((email) => email.trim())
    .filter(Boolean);
  const recipients = [...new Set([
    ...(configuredRecipients ?? []),
    ...(adminRecipients ?? []),
  ])];

  if (!apiKey || !from) {
    throw new Error("Order notification email is not configured. Set RESEND_API_KEY and AUTH_EMAIL_FROM.");
  }
  if (recipients.length === 0) {
    throw new Error("No order notification recipient configured. Set ORDER_NOTIFICATION_EMAIL or AUTH_ADMIN_EMAILS.");
  }

  const itemLines = order.items.map((item) => {
    const design = item.customDesign
      ? `\n  Custom design: ${item.customDesign.fileName} (${item.customDesign.placement})`
      : "";
    return `- ${item.quantity} x ${item.name} (${item.color}, size ${item.size}) - Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}${design}`;
  });
  const text = [
    `New order received: ${order.id}`,
    `Placed: ${order.createdAt}`,
    "",
    "Customer",
    `Name: ${order.customer.name}`,
    `Email: ${order.customer.email}`,
    `Phone: ${order.customer.phone}`,
    `Delivery address: ${order.customer.address}`,
    "",
    "Items",
    ...itemLines,
    ...(order.coupon ? [`Coupon: ${order.coupon.code} (Rs. ${order.coupon.discountAmount.toLocaleString("en-PK")} discount)`] : []),
    `Total: Rs. ${order.total.toLocaleString("en-PK")}`,
  ].join("\n");

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to: recipients,
    subject: `New order received: ${order.id}`,
    text,
  });

  if (error) {
    throw new Error(`Could not send order notification email: ${error.message}`);
  }
}
