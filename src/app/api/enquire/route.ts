import { NextResponse } from "next/server";

interface EnquireItem {
  product: {
    name: string;
    price: number;
  };
  quantity: number;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      enquiryType,
      productName,
      price,
      quantity,
      totalAmount,
      productUrl,
      items,
      estimatedTotal,
      customerName,
      customerPhone,
      companyName,
      contactName,
      phone,
      email,
      occasion,
      giftFormat,
      quantityRange,
      brandingOptions,
      notes,
    } = body;

    const businessNumber = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "919952820016";

    let formattedMessage = "";

    if (enquiryType === "corporate") {
      formattedMessage = [
        "🏢 *AUTOMATED CORPORATE GIFTING ENQUIRY* 🏢",
        "",
        companyName ? `🏛️ *Organisation:* ${companyName}` : null,
        contactName ? `👤 *Contact Person:* ${contactName}` : null,
        phone ? `📞 *Phone / WhatsApp:* ${phone}` : null,
        email ? `✉️ *Work Email:* ${email}` : null,
        occasion ? `🎉 *Occasion:* ${occasion}` : null,
        giftFormat ? `🎁 *Gift Box Format:* ${giftFormat}` : null,
        quantityRange ? `📦 *Estimated Quantity:* ${quantityRange}` : null,
        Array.isArray(brandingOptions) && brandingOptions.length > 0
          ? `✨ *Customisation:* ${brandingOptions.join(", ")}`
          : null,
        notes ? `📝 *Notes:* ${notes}` : null,
      ]
        .filter(Boolean)
        .join("\n");
    } else if (productName) {
      formattedMessage = `
🚨 *AUTOMATED PRODUCT ENQUIRY* 🚨

🧼 *Product:* ${productName}
💰 *Unit Price:* ₹${price}
📦 *Quantity:* ${quantity}
💵 *Total Amount:* ₹${totalAmount}
🔗 *Product Link:* ${productUrl || "N/A"}
${customerName ? `👤 *Customer Name:* ${customerName}\n` : ""}${customerPhone ? `📞 *Customer Phone:* ${customerPhone}\n` : ""}
      `.trim();
    } else if (items && items.length > 0) {
      formattedMessage = `
🚨 *AUTOMATED WISHLIST ENQUIRY* 🚨

${(items as EnquireItem[])
  .map(
    (item: EnquireItem, idx: number) =>
      `${idx + 1}. *${item.product.name}*\n   Qty: ${item.quantity} | Unit Price: ₹${item.product.price} | Subtotal: ₹${item.product.price * item.quantity}`
  )
  .join("\n")}

💵 *Estimated Total:* ₹${estimatedTotal}
${customerName ? `👤 *Customer Name:* ${customerName}\n` : ""}${customerPhone ? `📞 *Customer Phone:* ${customerPhone}\n` : ""}
      `.trim();
    } else {
      formattedMessage = `
🚨 *AUTOMATED GENERAL ENQUIRY* 🚨
Customer requested skincare consultation.
      `.trim();
    }

    console.log(`[AUTOMATED ENQUIRY TO ${businessNumber}]:`, formattedMessage);

    // If Meta WhatsApp Cloud API is configured in environment variables:
    if (process.env.WHATSAPP_CLOUD_API_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID) {
      const response = await fetch(
        `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_CLOUD_API_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: businessNumber,
            type: "text",
            text: { body: formattedMessage },
          }),
        }
      );
      const data = await response.json();
      console.log("WhatsApp Cloud API Response:", data);
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted automatically to business number " + businessNumber,
      details: formattedMessage,
    });
  } catch (error: unknown) {
    console.error("Error sending automated enquiry:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
