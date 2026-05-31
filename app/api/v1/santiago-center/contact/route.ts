import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Protección contra robots de spam (HoneyPot)
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: false, message: "Solicitud rechazada por filtros de seguridad anti-spam (HoneyPot)." },
        { status: 400 }
      );
    }

    // 2. Validación de campos requeridos (nombre, correo, teléfono, mensaje)
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json(
        { success: false, message: "Todos los campos obligatorios deben ser completados (nombre, correo, teléfono y mensaje)." },
        { status: 400 }
      );
    }
    
    // 3. Validación de formato de correo electrónico en el servidor
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: "El formato del correo electrónico ingresado no es válido." },
        { status: 400 }
      );
    }

    // 4. Validación de formato de teléfono en el servidor (mínimo 8 dígitos)
    const cleanPhone = body.phone.replace(/\D/g, "");
    if (cleanPhone.length < 8) {
      return NextResponse.json(
        { success: false, message: "El número de teléfono debe tener al menos 8 dígitos numéricos." },
        { status: 400 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: "Tu solicitud de inscripción/contacto ha sido recibida con éxito. Un asesor del Centro de Negocios se pondrá en contacto contigo pronto.",
      data: body
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Error al procesar el formulario en el servidor." },
      { status: 500 }
    );
  }
}
