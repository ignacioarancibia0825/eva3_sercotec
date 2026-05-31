import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    principal_center: {
      name: "Centro Principal Santiago",
      address: "Manuel Rodríguez Sur 749, Santiago (Metro Toesca)",
      phone: "+56 9 3927 5633",
      email: "centro.santiago@centrossercotec.cl",
      schedule: "Lunes a Viernes de 9:00 – 18:00 hrs.",
      staff: {
        jefe_centro: "Christian Gacitúa L.",
        asistente_ejecutiva: "María Victoria Cuevas H."
      }
    },
    satellite_centers: [
      {
        name: "Centro Satélite Providencia",
        address: "Los Jesuitas 881, Providencia (primer piso)",
        phone: "+56 9 3927 5633",
        email: "centro.santiago@centrossercotec.cl",
        schedule: "Martes y jueves de 09:00 – 13:00 hrs.",
        staff: {
          asesor_responsable: "Francisco Ramirez"
        }
      }
    ],
    mobile_points: [
      {
        location_name: "Punto de Atención Universidad Tecnológica Metropolitana",
        address: "Dr. Hernán Alessandri 644, Providencia",
        schedule: "2 miércoles al mes de 09:00 a 13:00 hrs. (confirmar con asesor)",
        handler_advisor: "Pablo Andrewartha"
      },
      {
        location_name: "Punto de Atención Universidad Autónoma de Chile",
        address: "Pedro de Valdivia 425, Providencia",
        schedule: "2 miércoles al mes de 09:00 a 13:00 hrs. (confirmar con asesor)",
        handler_advisor: "Tania Avillo"
      },
      {
        location_name: "Punto de Atención DUOC Alameda",
        address: "España 8, Santiago",
        schedule: "2 jueves al mes de 09:00 a 13:00 hrs. (confirmar con asesor)",
        handler_advisor: "Mauricio Vargas"
      }
    ]
  });
}
