import { NextResponse } from 'next/server';

const COORDENADAS = {
  "A701": { lat: -23.54, lon: -46.63 },
  "A001": { lat: -15.78, lon: -47.92 },
  "A401": { lat: -10.91, lon: -37.07 },
  "A201": { lat: -1.45, lon: -48.50 },
  "A502": { lat: -19.92, lon: -43.94 },
  "A801": { lat: 2.82, lon: -60.67 },
  "A702": { lat: -20.44, lon: -54.61 },
  "A901": { lat: -15.60, lon: -56.09 },
  "A807": { lat: -25.42, lon: -49.27 },
  "A806": { lat: -27.59, lon: -48.54 },
  "A301": { lat: -3.71, lon: -38.54 },
  "A002": { lat: -16.68, lon: -49.25 },
  "A305": { lat: -7.11, lon: -34.86 },
  "A203": { lat: 0.03, lon: -51.06 },
  "A402": { lat: -9.66, lon: -35.73 },
  "A101": { lat: -3.10, lon: -60.02 },
  "A304": { lat: -5.79, lon: -35.20 },
  "A003": { lat: -10.24, lon: -48.32 },
  "A801-RS": { lat: -30.03, lon: -51.21 },
  "A902": { lat: -8.76, lon: -63.90 },
  "A301-PE": { lat: -8.05, lon: -34.88 },
  "A102": { lat: -9.97, lon: -67.80 },
  "A601": { lat: -22.90, lon: -43.17 },
  "A401-BA": { lat: -12.97, lon: -38.50 },
  "A202": { lat: -2.53, lon: -44.30 },
  "A302": { lat: -5.09, lon: -42.80 },
  "A602": { lat: -20.31, lon: -40.31 }
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const estacao = searchParams.get('estacao') || 'A701';
  const coord = COORDENADAS[estacao] || COORDENADAS["A701"];

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coord.lat}&longitude=${coord.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    );
    const data = await res.json();
    
    return NextResponse.json({
      TEM_AR: data.current.temperature_2m,
      UMD_INST: data.current.relative_humidity_2m,
      VEN_VEL: data.current.wind_speed_10m
    });
  } catch (error) {
    return NextResponse.json({ error: 'Erro' }, { status: 500 });
  }
}