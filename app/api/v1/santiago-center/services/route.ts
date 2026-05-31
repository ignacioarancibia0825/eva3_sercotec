import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: "srv_preventivo",
      title: "Acompañamiento Preventivo",
      description: "Ayuda a prolongar la vida útil de los negocios y a aumentar su productividad mediante asesorías periódicas.",
      category: "Acompañamiento Empresarial"
    },
    {
      id: "srv_correctivo",
      title: "Acompañamiento Correctivo",
      description: "Se encarga de resolver cualquier dificultad o desafío que afecte la gestión o el desarrollo de las empresas.",
      category: "Acompañamiento Empresarial"
    },
    {
      id: "srv_gestion",
      title: "Gestión de Negocios",
      description: "Orientación, capacitación y apoyo en áreas clave como administración, finanzas, marketing digital y procesos de innovación. Incluye diagnósticos, planes de mejora, talleres especializados y seguimiento continuo.",
      category: "Gestión"
    },
    {
      id: "srv_sostenibilidad",
      title: "Eficiencia y Sostenibilidad",
      description: "Incorporación de herramientas digitales, optimización de procesos e implementación de estrategias de crecimiento mediante capacitaciones, asesorías técnicas, vinculación y verificación de resultados.",
      category: "Innovación"
    },
    {
      id: "srv_vinculacion",
      title: "Vinculación Empresarial",
      description: "Espacios de networking, articulación con instituciones públicas y privadas, y acceso a programas de financiamiento.",
      category: "Redes"
    }
  ]);
}
