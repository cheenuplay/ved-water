import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const data = await req.json();

  const orderId = Math.floor(Math.random() * 100000);

  await resend.emails.send({
    from: "Ved Water <onboarding@resend.dev>",
    to: "disgamerop0@gmail.com", // ← PUT YOUR EMAIL HERE
    subject: `New Order #${orderId}`,
    html: `
      <h2>🚀 New Ved Water Order</h2>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Business:</strong> ${data.businessName}</p>
      <p><strong>Quantity:</strong> ${data.quantity}</p>
      <p><strong>Contact:</strong> ${data.contact}</p>
      <p><strong>Details:</strong> ${data.details}</p>
    `,
  });

  return Response.json({ success: true });
}