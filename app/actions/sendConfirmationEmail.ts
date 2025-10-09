// app/actions/sendConfirmationEmail.ts
"use server";

import { Resend } from "resend";
import { revalidatePath } from "next/cache";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendConfirmationEmail(formData: FormData) {
  const entryId = formData.get("entryId") as string;
  const fullName = formData.get("fullName") as string;
  const email = formData.get("email") as string;
  const tickets = formData.get("tickets") as string; // stringified array

  if (!entryId || !email || !fullName) {
    return { success: false, message: "Faltan datos para enviar el correo." };
  }

  try {
    const ticketList = JSON.parse(tickets);

    await resend.emails.send({
      from: "Rifa Los Cuatro Fantásticos <notificaciones@rifasloscuatrofantasticos.com>",
      to: email,
      subject: "🎉 ¡Tu compra fue confirmada! - Rifa Los Fantásticos",
      html: `
        <div style="background-color:#f5f7fa;padding:40px 0;font-family:Arial,Helvetica,sans-serif;color:#333;">
          <div style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.1);">
            
            <!-- Header con logo -->
            <div style="background:linear-gradient(90deg,#d32f2f,#ff9800);padding:20px;text-align:center;">
              <img src="https://rifasloscuatrofantasticos.com/4fantasticos.png" alt="Rifa Los Cuatro Fantásticos" width="160" style="border-radius:8px;" />
            </div>

            <!-- Contenido principal -->
            <div style="padding:30px 25px;text-align:center;">
              <h2 style="color:#d32f2f;">🎉 ¡Felicidades, ${fullName}!</h2>
              <p style="font-size:16px;line-height:1.5;margin-bottom:20px;">
                Tu compra ha sido <strong>verificada y confirmada</strong> para la rifa.
              </p>

              <h3 style="color:#333;margin-bottom:10px;">🎟️ Tus boletos:</h3>
              <div style="text-align:left;display:inline-block;margin:auto;">
                <ul style="padding:0;margin:0;list-style:none;">
                  ${ticketList.map((t: string) => `
                    <li style="background:#fef3f2;border:1px solid #ffd5d0;margin:6px 0;padding:10px 14px;border-radius:6px;font-weight:bold;">
                      ${t}
                    </li>
                  `).join("")}
                </ul>
              </div>

              <!-- Botón Ver mis boletos -->
              <a href="https://rifasloscuatrofantasticos.com"
                style="display:inline-block;margin-top:25px;background:#d32f2f;color:white;padding:12px 24px;border-radius:6px;
                       text-decoration:none;font-weight:bold;box-shadow:0 2px 6px rgba(0,0,0,0.15);">
                Ver mis boletos
              </a>

              <p style="margin-top:30px;font-size:15px;color:#555;">
                ¡Mucha suerte! El sorteo se realizará próximamente 🎁
              </p>
            </div>

            <!-- Footer -->
            <div style="background-color:#f0f0f0;padding:15px;text-align:center;font-size:12px;color:#777;">
              <p>Este mensaje fue enviado automáticamente por <strong>Rifa Los Cuatro Fantásticos</strong>.</p>
              <p>Por favor, no respondas a este correo.</p>
              <p>© 2025 rifasloscuatrofantasticos.com</p>
            </div>

          </div>
        </div>
      `,
    });

    // Opcional: marcar en la base de datos que el email fue enviado
    // await markEmailAsSent(entryId);

    revalidatePath("/dashboard");
    return { success: true, message: "Correo de confirmación enviado." };
  } catch (error) {
    console.error("Error al enviar email:", error);
    return { success: false, message: "Error al enviar el correo. Inténtalo más tarde." };
  }
}
