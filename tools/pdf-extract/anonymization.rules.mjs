/**
 * Reglas deterministas de anonimización (DA-26 Opción B / Enmienda CA-01).
 * Cada entrada corresponde exactamente a 1 de las 61 maestras PNG en manifest.json.
 * Coordenadas verificadas visualmente en content-source/review/grids/<imageId>.png.
 */

const DARK_BG = '#1c2230';
const DARK_CARD = '#262e40';
const LIGHT_BG = '#ffffff';
const LIGHT_CARD = '#f8fafc';
const GREEN_HDR = '#19a938';
const GREEN_BAR = '#198f35';
const YELLOW_CARD = '#f8b517';
const BUBBLE_GRAY = '#eceff1';
const MAP_GRAY = '#e5e7eb';

function r(category, x, y, width, height, fill, textColor, label, opts = {}) {
  return {
    category,
    x,
    y,
    width,
    height,
    fill,
    textColor,
    label,
    fontSize: opts.fontSize ?? Math.max(9, Math.min(14, Math.floor(height * 0.56))),
    rx: opts.rx ?? 4,
    align: opts.align ?? 'start',
  };
}

export const ANONYMIZATION_RULES = {
  // ======================== PARTE 1 (16 maestras) ========================
  'p1-pg01-logo': {
    status: 'clean',
    notes: 'Logotipo institucional Taxitel sin datos personales ni operativos.',
    regions: [],
  },
  'p1-pg02-escritorio': {
    status: 'anonymized',
    notes: 'Oculta aplicaciones personales y fondo de operadora conservando intacto el ícono Conductor y su marca roja.',
    regions: [
      r('dispositivo', 0, 0, 458, 366, '#12266e', '#cbd5e1', 'ESCRITORIO MÓVIL DEMO', { fontSize: 13, align: 'center', rx: 0 }),
      r('dispositivo', 138, 366, 320, 144, '#12266e', '#cbd5e1', '', { rx: 0 }),
      r('dispositivo', 0, 510, 458, 384, '#12266e', '#cbd5e1', '', { rx: 0 }),
    ],
  },
  'p1-pg03-no-disponible': {
    status: 'clean',
    notes: 'Pantalla genérica NO DISPONIBLE sin datos sensibles.',
    regions: [],
  },
  'p1-pg04-no-disp-btn': {
    status: 'clean',
    notes: 'Pantalla genérica NO DISPONIBLE señalando botón de estado.',
    regions: [],
  },
  'p1-pg04-dlg-estado': {
    status: 'clean',
    notes: 'Diálogo genérico Cambiar estado sin datos sensibles.',
    regions: [],
  },
  'p1-pg05-dlg-disponible': {
    status: 'clean',
    notes: 'Diálogo genérico resaltando Disponible sin datos sensibles.',
    regions: [],
  },
  'p1-pg06-lista-viajes': {
    status: 'anonymized',
    notes: 'Anonimiza zona superior y direcciones/empresas de ambas tarjetas conservando distancias, estrellas y tarifas.',
    regions: [
      r('zona', 68, 6, 355, 36, GREEN_HDR, '#ffffff', 'ZONA DEMO', { fontSize: 16, align: 'center' }),
      r('direccion', 68, 148, 350, 28, LIGHT_BG, '#15803d', 'ORIGEN DEMO 1', { fontSize: 13 }),
      r('direccion', 36, 178, 250, 26, LIGHT_BG, '#475569', '[ REFERENCIA DEMO 1 ]', { fontSize: 12 }),
      r('direccion', 68, 214, 345, 28, LIGHT_BG, '#1e293b', 'DESTINO DEMO 1', { fontSize: 13 }),
      r('direccion', 36, 244, 250, 26, LIGHT_BG, '#475569', '[ REFERENCIA DESTINO 1 ]', { fontSize: 12 }),
      r('direccion', 68, 404, 355, 30, LIGHT_BG, '#15803d', 'ORIGEN DEMO 2', { fontSize: 13 }),
      r('direccion', 36, 434, 270, 28, LIGHT_BG, '#475569', '[ REFERENCIA DEMO 2 ]', { fontSize: 12 }),
      r('direccion', 68, 470, 375, 32, LIGHT_BG, '#1e293b', 'DESTINO DEMO 2', { fontSize: 13 }),
      r('direccion', 36, 502, 320, 28, LIGHT_BG, '#475569', '[ REFERENCIA DESTINO 2 ]', { fontSize: 12 }),
    ],
  },
  'p1-pg07-dlg-calle': {
    status: 'clean',
    notes: 'Diálogo genérico resaltando Servicio de Calle sin datos sensibles.',
    regions: [],
  },
  'p1-pg08-servicio-calle': {
    status: 'clean',
    notes: 'Pantalla genérica SERVICIO DE CALLE sin datos sensibles.',
    regions: [],
  },
  'p1-pg09-calle-en-curso': {
    status: 'anonymized',
    notes: 'Anonimiza la ubicación específica de recogida conservando A50, Chat Base y FINALIZAR.',
    regions: [
      r('direccion', 64, 114, 350, 40, LIGHT_BG, '#1e293b', 'UBICACIÓN DEMO', { fontSize: 16 }),
    ],
  },
  'p1-pg10-precio-sugerido': {
    status: 'clean',
    notes: 'Pantalla genérica EFECTIVO S/ 6.50 y COMPLETAR SERVICIO.',
    regions: [],
  },
  'p1-pg11-no-disp-chat': {
    status: 'clean',
    notes: 'Pantalla genérica NO DISPONIBLE resaltando botón de chat.',
    regions: [],
  },
  'p1-pg11-mensajes': {
    status: 'anonymized',
    notes: 'Oculta mensajes operativos reales de despacho conservando la interfaz de chat.',
    regions: [
      r('mensajes', 34, 98, 326, 52, BUBBLE_GRAY, '#334155', 'MENSAJE OPERATIVO DEMO 1', { fontSize: 12 }),
      r('mensajes', 34, 176, 386, 56, BUBBLE_GRAY, '#334155', 'MENSAJE OPERATIVO DEMO 2', { fontSize: 12 }),
      r('mensajes', 34, 254, 344, 56, BUBBLE_GRAY, '#334155', 'MENSAJE OPERATIVO DEMO 3', { fontSize: 12 }),
      r('mensajes', 34, 332, 386, 74, BUBBLE_GRAY, '#334155', 'MENSAJE OPERATIVO DEMO 4', { fontSize: 12 }),
      r('mensajes', 34, 434, 386, 74, BUBBLE_GRAY, '#334155', 'MENSAJE OPERATIVO DEMO 5', { fontSize: 12 }),
      r('mensajes', 34, 536, 386, 100, BUBBLE_GRAY, '#334155', 'AVISO DE CENTRAL DEMO', { fontSize: 12 }),
      r('mensajes', 34, 656, 386, 100, BUBBLE_GRAY, '#334155', 'AVISO DE CENTRAL DEMO', { fontSize: 12 }),
    ],
  },
  'p1-pg12-no-disp-alerta': {
    status: 'clean',
    notes: 'Pantalla genérica NO DISPONIBLE resaltando botón de emergencia.',
    regions: [],
  },
  'p1-pg12-dlg-alerta': {
    status: 'clean',
    notes: 'Modal genérico de confirmación de emergencia sin datos sensibles.',
    regions: [],
  },
  'p1-pg13-confirmar-fin': {
    status: 'clean',
    notes: 'Diálogo genérico de confirmación de fin de servicio sin datos sensibles.',
    regions: [],
  },

  // ======================== PARTE 2 (15 maestras) ========================
  'p2-pg01-logo': {
    status: 'clean',
    notes: 'Logotipo institucional Taxitel de portada (PARTE 2).',
    regions: [],
  },
  'p2-pg02-dlg-disponible': {
    status: 'clean',
    notes: 'Diálogo genérico Cambiar estado resaltando Disponible.',
    regions: [],
  },
  'p2-pg04-distancias': {
    status: 'anonymized',
    notes: 'Anonimiza zona, dirección y referencia de origen en lámina didáctica conservando flechas explicativas y distancias.',
    regions: [
      r('zona', 110, 12, 480, 56, GREEN_HDR, '#ffffff', 'ZONA DEMO', { fontSize: 22, align: 'center' }),
      r('direccion', 100, 212, 340, 44, LIGHT_BG, '#15803d', 'ORIGEN DEMO', { fontSize: 20 }),
      r('direccion', 48, 258, 390, 44, LIGHT_BG, '#475569', '[ ZONA ORIGEN DEMO ]', { fontSize: 18 }),
    ],
  },
  'p2-pg05-oferta-card': {
    status: 'anonymized',
    notes: 'Anonimiza zona superior y dirección/referencia de recogida en tarjeta de oferta.',
    regions: [
      r('zona', 45, 4, 215, 24, GREEN_HDR, '#ffffff', 'ZONA DEMO', { fontSize: 12, align: 'center' }),
      r('direccion', 42, 90, 170, 22, LIGHT_BG, '#15803d', 'DIRECCIÓN DEMO', { fontSize: 11 }),
      r('direccion', 22, 112, 185, 20, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 10 }),
    ],
  },
  'p2-pg05-datos-servicio': {
    status: 'anonymized',
    notes: 'Anonimiza dirección/referencia de recogida y etiquetas geográficas identificables en mapa manteniendo marcadores, −/+ y ACEPTAR.',
    regions: [
      r('direccion', 34, 68, 175, 22, LIGHT_BG, '#1e293b', 'ORIGEN DEMO', { fontSize: 11 }),
      r('direccion', 20, 90, 175, 22, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 10 }),
      r('mapa', 54, 180, 74, 14, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 82, 196, 62, 42, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 198, 208, 52, 24, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 0, 248, 52, 24, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 130, 242, 66, 18, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 252, 314, 25, 34, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 152, 360, 70, 18, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 182, 376, 95, 28, MAP_GRAY, '#475569', '', { rx: 2 }),
    ],
  },
  'p2-pg06-esperando-cliente': {
    status: 'anonymized',
    notes: 'Oculta nombres de vías y puntos privados en el mapa conservando marcadores de unidad/cliente, barra verde y contador.',
    regions: [
      r('mapa', 250, 14, 62, 36, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 28, 36, 52, 68, '#78909c', '#ffffff', '', { rx: 2 }),
      r('mapa', 174, 344, 120, 46, MAP_GRAY, '#475569', 'PUNTO DEMO', { fontSize: 10, align: 'center' }),
      r('mapa', 166, 408, 124, 46, MAP_GRAY, '#475569', 'COMERCIO DEMO', { fontSize: 10, align: 'center' }),
      r('mapa', 0, 516, 50, 40, MAP_GRAY, '#475569', '', { rx: 2 }),
      r('mapa', 296, 526, 108, 46, MAP_GRAY, '#475569', 'LOCAL DEMO', { fontSize: 10, align: 'center' }),
    ],
  },
  'p2-pg07-en-sitio': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía de perfil y nombre del cliente conservando EN SITIO y barra de servicio.',
    regions: [
      r('direccion', 26, 68, 180, 26, LIGHT_BG, '#1e293b', 'ORIGEN DEMO', { fontSize: 12 }),
      r('direccion', 26, 94, 180, 20, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 10 }),
      r('fotografia', 4, 384, 52, 52, '#cbd5e1', '#1e293b', 'PD', { fontSize: 13, align: 'center', rx: 26 }),
      r('nombre', 56, 396, 130, 24, LIGHT_BG, '#1e293b', 'PASAJERO DEMO', { fontSize: 12 }),
    ],
  },
  'p2-pg08-origen-a50': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía y nombre del pasajero conservando recuadro rojo en A50.',
    regions: [
      r('direccion', 24, 62, 160, 24, LIGHT_BG, '#1e293b', 'ORIGEN DEMO', { fontSize: 11 }),
      r('direccion', 24, 86, 160, 18, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 9 }),
      r('fotografia', 4, 346, 48, 48, '#cbd5e1', '#1e293b', 'PD', { fontSize: 12, align: 'center', rx: 24 }),
      r('nombre', 52, 356, 120, 22, LIGHT_BG, '#1e293b', 'PASAJERO DEMO', { fontSize: 11 }),
    ],
  },
  'p2-pg08-origen-dlg-alerta': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía y nombre visibles detrás del modal de alerta.',
    regions: [
      r('direccion', 24, 62, 160, 24, '#737373', '#f1f5f9', 'ORIGEN DEMO', { fontSize: 11 }),
      r('direccion', 24, 86, 160, 18, '#737373', '#cbd5e1', '[ ZONA DEMO ]', { fontSize: 9 }),
      r('fotografia', 4, 346, 48, 48, '#64748b', '#f8fafc', 'PD', { fontSize: 12, align: 'center', rx: 24 }),
      r('nombre', 52, 356, 120, 22, '#737373', '#f1f5f9', 'PASAJERO DEMO', { fontSize: 11 }),
    ],
  },
  'p2-pg09-origen-chat': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía y nombre conservando recuadro rojo en Chat Base.',
    regions: [
      r('direccion', 24, 62, 160, 24, LIGHT_BG, '#1e293b', 'ORIGEN DEMO', { fontSize: 11 }),
      r('direccion', 24, 86, 160, 18, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 9 }),
      r('fotografia', 4, 344, 48, 48, '#cbd5e1', '#1e293b', 'PD', { fontSize: 12, align: 'center', rx: 24 }),
      r('nombre', 52, 354, 120, 22, LIGHT_BG, '#1e293b', 'PASAJERO DEMO', { fontSize: 11 }),
    ],
  },
  'p2-pg09-mensajes': {
    status: 'anonymized',
    notes: 'Oculta mensajes operativos reales de despacho en la vista de Mensajes desde viaje.',
    regions: [
      r('mensajes', 10, 42, 152, 24, BUBBLE_GRAY, '#334155', 'MENSAJE DEMO 1', { fontSize: 8 }),
      r('mensajes', 10, 74, 174, 24, BUBBLE_GRAY, '#334155', 'MENSAJE DEMO 2', { fontSize: 8 }),
      r('mensajes', 10, 108, 154, 24, BUBBLE_GRAY, '#334155', 'MENSAJE DEMO 3', { fontSize: 8 }),
      r('mensajes', 10, 142, 174, 30, BUBBLE_GRAY, '#334155', 'MENSAJE DEMO 4', { fontSize: 8 }),
      r('mensajes', 10, 184, 174, 30, BUBBLE_GRAY, '#334155', 'MENSAJE DEMO 5', { fontSize: 8 }),
      r('mensajes', 10, 226, 174, 42, BUBBLE_GRAY, '#334155', 'AVISO CENTRAL DEMO', { fontSize: 8 }),
      r('mensajes', 10, 278, 174, 42, BUBBLE_GRAY, '#334155', 'AVISO CENTRAL DEMO', { fontSize: 8 }),
    ],
  },
  'p2-pg10-origen-info': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía y nombre conservando recuadro rojo en Información.',
    regions: [
      r('direccion', 24, 62, 160, 24, LIGHT_BG, '#1e293b', 'ORIGEN DEMO', { fontSize: 11 }),
      r('direccion', 24, 86, 160, 18, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 9 }),
      r('fotografia', 4, 346, 48, 48, '#cbd5e1', '#1e293b', 'PD', { fontSize: 12, align: 'center', rx: 24 }),
      r('nombre', 52, 356, 120, 22, LIGHT_BG, '#1e293b', 'PASAJERO DEMO', { fontSize: 11 }),
    ],
  },
  'p2-pg10-info-viaje': {
    status: 'anonymized',
    notes: 'Anonimiza fotografía, nombre completo del pasajero y dirección de origen conservando Cancelar viaje.',
    regions: [
      r('fotografia', 20, 124, 54, 54, '#cbd5e1', '#1e293b', 'PD', { fontSize: 13, align: 'center', rx: 27 }),
      r('nombre', 78, 128, 148, 30, LIGHT_BG, '#1e293b', 'PASAJERO DEMO', { fontSize: 11 }),
      r('direccion', 40, 234, 150, 20, LIGHT_BG, '#1e293b', 'ORIGEN DEMO', { fontSize: 10 }),
      r('direccion', 40, 254, 150, 22, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 9 }),
    ],
  },
  'p2-pg11-iniciar-servicio': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía y nombre conservando botón INICIAR SERVICIO.',
    regions: [
      r('direccion', 26, 68, 180, 26, LIGHT_BG, '#1e293b', 'ORIGEN DEMO', { fontSize: 12 }),
      r('direccion', 26, 94, 180, 24, LIGHT_BG, '#475569', '[ ZONA DEMO ]', { fontSize: 10 }),
      r('fotografia', 4, 384, 52, 52, '#cbd5e1', '#1e293b', 'PD', { fontSize: 13, align: 'center', rx: 26 }),
      r('nombre', 56, 394, 135, 32, LIGHT_BG, '#1e293b', 'PASAJERO DEMO', { fontSize: 12 }),
    ],
  },
  'p2-pg12-finalizar': {
    status: 'anonymized',
    notes: 'Anonimiza fotografía y nombre del pasajero conservando Destino y botón FINALIZAR.',
    regions: [
      r('fotografia', 4, 384, 52, 52, '#cbd5e1', '#1e293b', 'PD', { fontSize: 13, align: 'center', rx: 26 }),
      r('nombre', 56, 396, 130, 24, LIGHT_BG, '#1e293b', 'PASAJERO DEMO', { fontSize: 12 }),
    ],
  },

  // ======================== PARTE 3 (22 maestras) ========================
  'p3-pg01-logo': {
    status: 'clean',
    notes: 'Logotipo institucional Taxitel de portada (PARTE 3).',
    regions: [],
  },
  'p3-pg02-espera': {
    status: 'anonymized',
    notes: 'Anonimiza zona superior conservando el recuadro rojo en el menú hamburguesa.',
    regions: [
      r('zona', 78, 8, 310, 32, GREEN_HDR, '#ffffff', 'ZONA DEMO', { fontSize: 15, align: 'center' }),
    ],
  },
  'p3-pg02-menu': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y código de unidad real por CONDUCTOR DEMO X13 conservando menú, saldo y versión.',
    regions: [
      r('nombre', 136, 16, 195, 86, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 13 }),
    ],
  },
  'p3-pg03-menu-perfil': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y unidad por CONDUCTOR DEMO X13 conservando recuadro rojo en Perfil.',
    regions: [
      r('nombre', 110, 28, 165, 86, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 11 }),
    ],
  },
  'p3-pg03-perfil': {
    status: 'anonymized',
    notes: 'Anonimiza nombre del conductor, vehículo real, placa y unidad por CONDUCTOR DEMO X13 y placa ABC-123.',
    regions: [
      r('nombre', 116, 94, 210, 28, DARK_BG, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 12 }),
      r('placa', 116, 122, 200, 56, DARK_BG, '#cbd5e1', 'VEHÍCULO DEMO · ABC-123', { fontSize: 11 }),
    ],
  },
  'p3-pg04-menu-hist': {
    status: 'anonymized',
    notes: 'Anonimiza nombre y unidad en menú lateral conservando recuadro rojo en Historial.',
    regions: [
      r('nombre', 92, 138, 130, 58, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 9 }),
    ],
  },
  'p3-pg04-hist-todos': {
    status: 'anonymized',
    notes: 'Anonimiza nombres completos de pasajeros y direcciones en tarjetas de Historial.',
    regions: [
      r('nombre', 44, 294, 210, 24, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 10 }),
      r('direccion', 44, 318, 190, 24, DARK_BG, '#cbd5e1', 'ORIGEN DEMO', { fontSize: 10 }),
      r('nombre', 44, 432, 210, 24, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 10 }),
      r('direccion', 44, 456, 190, 46, DARK_BG, '#cbd5e1', 'ORIGEN / DESTINO DEMO', { fontSize: 10 }),
      r('nombre', 44, 552, 210, 24, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 10 }),
      r('direccion', 44, 576, 190, 24, DARK_BG, '#cbd5e1', 'ORIGEN DEMO', { fontSize: 10 }),
    ],
  },
  'p3-pg04-hist-vales': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo del pasajero y dirección de origen en filtro Sólo Vales.',
    regions: [
      r('nombre', 44, 304, 210, 24, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 10 }),
      r('direccion', 44, 328, 190, 24, DARK_BG, '#cbd5e1', 'ORIGEN DEMO', { fontSize: 10 }),
    ],
  },
  'p3-pg05-menu-llegadas': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y unidad por CONDUCTOR DEMO X13 conservando recuadro rojo en Llegadas.',
    regions: [
      r('nombre', 112, 16, 165, 72, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 11 }),
    ],
  },
  'p3-pg05-llegadas': {
    status: 'clean',
    notes: 'Panel informativo público de llegadas de vuelos AQP sin datos personales de conductor o pasajero.',
    regions: [],
  },
  'p3-pg06-informes': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y unidad por CONDUCTOR DEMO X13 conservando menú e Informes (1 y 2).',
    regions: [
      r('nombre', 88, 12, 130, 72, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 9 }),
    ],
  },
  'p3-pg07-claves-tabla': {
    status: 'clean',
    notes: 'Tabla de claves operativas genéricas sin datos personales.',
    regions: [],
  },
  'p3-pg07-claves-zonas': {
    status: 'clean',
    notes: 'Tabla de zonas de trabajo distritales genéricas sin datos personales.',
    regions: [],
  },
  'p3-pg08-normas': {
    status: 'clean',
    notes: 'Portada y filtros del Manual de Normas de Conducta sin datos personales.',
    regions: [],
  },
  'p3-pg09-menu-recargas': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y unidad por CONDUCTOR DEMO X13 conservando recuadro rojo en Recargas.',
    regions: [
      r('nombre', 148, 12, 210, 100, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 13 }),
    ],
  },
  'p3-pg09-pagos-recargas': {
    status: 'clean',
    notes: 'Submenú genérico Pagos y recargas (1 y 2) sin datos sensibles.',
    regions: [],
  },
  'p3-pg10-cobrar-vacio': {
    status: 'clean',
    notes: 'Vista vacía de Cobrar vales sin empresas ni direcciones reales.',
    regions: [],
  },
  'p3-pg10-cobrar-lista': {
    status: 'anonymized',
    notes: 'Anonimiza razón social real y direcciones de los vales confirmados conservando S/ 270, 50, Comisión 2%, montos y RECARGAR.',
    regions: [
      r('empresa', 52, 258, 180, 54, LIGHT_BG, '#1e293b', 'EMPRESA DEMO · ORIGEN/DESTINO', { fontSize: 9 }),
      r('empresa', 52, 342, 180, 54, LIGHT_BG, '#1e293b', 'EMPRESA DEMO · ORIGEN/DESTINO', { fontSize: 9 }),
      r('empresa', 52, 432, 180, 54, LIGHT_BG, '#1e293b', 'EMPRESA DEMO · ORIGEN/DESTINO', { fontSize: 9 }),
      r('empresa', 52, 512, 180, 28, LIGHT_BG, '#1e293b', 'EMPRESA DEMO', { fontSize: 9 }),
    ],
  },
  'p3-pg12-recarga-exitosa': {
    status: 'anonymized',
    notes: 'Anonimiza textos de empresa y direcciones visibles bajo el fondo atenuado detrás del modal RECARGA EXITOSA.',
    regions: [
      r('empresa', 44, 382, 160, 56, '#6b7280', '#e2e8f0', 'EMPRESA DEMO', { fontSize: 9 }),
      r('empresa', 44, 456, 160, 40, '#6b7280', '#e2e8f0', 'EMPRESA DEMO', { fontSize: 9 }),
    ],
  },
  'p3-pg12-menu-saldo': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y unidad por CONDUCTOR DEMO X13 conservando recuadro rojo en SALDO ACTUAL.',
    regions: [
      r('nombre', 148, 12, 210, 100, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 13 }),
    ],
  },
  'p3-pg13-menu-oscuro': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y unidad por CONDUCTOR DEMO X13 conservando recuadro en Desactivar Modo Nocturno.',
    regions: [
      r('nombre', 148, 12, 210, 100, DARK_CARD, '#f8fafc', 'CONDUCTOR DEMO X13', { fontSize: 13 }),
    ],
  },
  'p3-pg13-menu-claro': {
    status: 'anonymized',
    notes: 'Anonimiza nombre completo y unidad por CONDUCTOR DEMO X13 en cabecera verde del Modo Claro.',
    regions: [
      r('nombre', 148, 12, 210, 100, GREEN_HDR, '#ffffff', 'CONDUCTOR DEMO X13', { fontSize: 13 }),
    ],
  },

  // ======================== PARTE 4 (8 maestras) ========================
  'p4-pg02-oferta-vale': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen y referencia en el panel amarillo de oferta de vale corporativo.',
    regions: [
      r('direccion', 40, 464, 210, 24, YELLOW_CARD, '#1e293b', 'ORIGEN DEMO', { fontSize: 13 }),
      r('direccion', 40, 488, 210, 18, YELLOW_CARD, '#334155', '[ ZONA DEMO ]', { fontSize: 10 }),
    ],
  },
  'p4-pg02-vale-en-sitio': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía y nombre del pasajero conservando insignia VALE CORPORATIVO y botón EN SITIO.',
    regions: [
      r('direccion', 26, 68, 180, 26, DARK_BG, '#f8fafc', 'ORIGEN DEMO', { fontSize: 12 }),
      r('direccion', 26, 94, 180, 26, DARK_BG, '#94a3b8', '[ ZONA DEMO ]', { fontSize: 10 }),
      r('fotografia', 4, 384, 52, 52, '#334155', '#f8fafc', 'PD', { fontSize: 13, align: 'center', rx: 26 }),
      r('nombre', 54, 396, 130, 26, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 12 }),
    ],
  },
  'p4-pg03-vale-iniciar': {
    status: 'anonymized',
    notes: 'Anonimiza dirección de origen, fotografía y nombre del pasajero conservando INICIAR SERVICIO.',
    regions: [
      r('direccion', 26, 68, 180, 26, DARK_BG, '#f8fafc', 'ORIGEN DEMO', { fontSize: 12 }),
      r('direccion', 26, 94, 180, 26, DARK_BG, '#94a3b8', '[ ZONA DEMO ]', { fontSize: 10 }),
      r('fotografia', 4, 384, 52, 52, '#334155', '#f8fafc', 'PD', { fontSize: 13, align: 'center', rx: 26 }),
      r('nombre', 54, 394, 135, 30, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 12 }),
    ],
  },
  'p4-pg03-vale-finalizar': {
    status: 'anonymized',
    notes: 'Anonimiza fotografía y nombre del pasajero conservando Destino, VALE CORPORATIVO y FINALIZAR.',
    regions: [
      r('fotografia', 4, 384, 52, 52, '#334155', '#f8fafc', 'PD', { fontSize: 13, align: 'center', rx: 26 }),
      r('nombre', 54, 394, 135, 30, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 12 }),
    ],
  },
  'p4-pg04-completar-vale': {
    status: 'anonymized',
    notes: 'Anonimiza fotografía, nombre e iniciales CP del pasajero conservando estrellas, alerta de empresa faltante y recuadro rojo en Completar Vale.',
    regions: [
      r('fotografia', 52, 150, 68, 68, '#334155', '#f8fafc', 'PD', { fontSize: 16, align: 'center', rx: 34 }),
      r('nombre', 228, 164, 135, 26, DARK_BG, '#f8fafc', 'PASAJERO DEMO', { fontSize: 13 }),
      r('iniciales', 54, 506, 36, 36, '#db2777', '#ffffff', 'PD', { fontSize: 12, align: 'center', rx: 18 }),
    ],
  },
  'p4-pg05-form-vale': {
    status: 'anonymized',
    notes: 'Anonimiza empresa de ejemplo, nombres de pasajeros y destinos específicos en formulario Vales digitales Taxitel.',
    regions: [
      r('empresa', 28, 86, 190, 26, LIGHT_BG, '#475569', 'EMPRESA DEMO', { fontSize: 11 }),
      r('nombre', 30, 178, 175, 22, LIGHT_BG, '#334155', 'PASAJERO DEMO 1', { fontSize: 10 }),
      r('nombre', 30, 204, 175, 22, LIGHT_BG, '#334155', 'PASAJERO DEMO 2', { fontSize: 10 }),
      r('direccion', 30, 348, 190, 24, LIGHT_BG, '#334155', 'DESTINO DEMO 1', { fontSize: 10 }),
      r('direccion', 30, 376, 195, 24, LIGHT_BG, '#334155', 'DESTINO DEMO 2', { fontSize: 10 }),
      r('direccion', 30, 404, 195, 24, LIGHT_BG, '#334155', 'DESTINO DEMO 3', { fontSize: 10 }),
      r('direccion', 30, 434, 190, 24, LIGHT_BG, '#334155', 'DESTINO DEMO 4', { fontSize: 10 }),
    ],
  },
  'p4-pg05-nota-adicional': {
    status: 'clean',
    notes: 'Ejemplo genérico de redacción de Nota adicional (espera, carga, mensajería, peaje) sin datos personales.',
    regions: [],
  },
  'p4-pg06-resumen-vale': {
    status: 'anonymized',
    notes: 'Anonimiza fotografía, nombre del pasajero, empresa y avatares con iniciales conservando estrellas, conteos, Editar Vale y COMPLETAR SERVICIO.',
    regions: [
      r('fotografia', 34, 52, 48, 48, '#334155', '#f8fafc', 'PD', { fontSize: 12, align: 'center', rx: 24 }),
      r('nombre', 144, 56, 108, 22, DARK_BG, '#f8fafc', 'PASAJERO', { fontSize: 10 }),
      r('empresa', 32, 254, 210, 26, DARK_CARD, '#f8fafc', 'EMPRESA DEMO', { fontSize: 12 }),
      r('iniciales', 31, 281, 52, 37, '#0f766e', '#ffffff', 'P1 P2', { fontSize: 10, align: 'center', rx: 14 }),
    ],
  },
};
