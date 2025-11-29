import React, { useState, useEffect } from 'react';
import { Clock, Users, FileText, Download, ChevronRight, CheckCircle, AlertCircle, Award, TrendingUp, History, User, Briefcase, Brain, Target, Zap, Shield, HelpCircle, Info, BookOpen, AlertTriangle, CheckCircle2, Lightbulb } from 'lucide-react';

// Criterios de evaluación
const CRITERIOS = {
  5: { label: 'Excelente', desc: 'Supera expectativas', detalles: 'Situación compleja, metodología sistemática, impacto significativo', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-500' },
  4: { label: 'Muy Bueno', desc: 'Cumple expectativas', detalles: 'Situación relevante, enfoque lógico, resultado positivo', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-500' },
  3: { label: 'Bueno', desc: 'Cumple básico', detalles: 'Detalles limitados, enfoque correcto, sin métricas claras', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-500' },
  2: { label: 'Regular', desc: 'Bajo expectativas', detalles: 'Descripción vaga, sin metodología, resultado ambiguo', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-500' },
  1: { label: 'Deficiente', desc: 'No cumple', detalles: 'Sin ejemplo, evasivo, sin resultado ni aprendizaje', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-500' }
};

// Competencias Practicantes
const COMP_PRACTICANTES = [
  {
    id: 'pa', nombre: 'Pensamiento Analítico', icon: Brain, color: 'from-purple-500 to-indigo-600',
    comportamientos: ['Descompone problemas', 'Identifica patrones', 'Usa debugging sistemático'],
    preguntas: [
      { id: 'pa1', tipo: 'Situación', texto: 'Cuéntame sobre un bug que no podías resolver. ¿Qué desarrollabas?', evaluar: 'Complejidad técnica, especificidad, contexto', excelente: 'Problema técnico específico con contexto completo', deficiente: 'Vago sin detalles' },
      { id: 'pa2', tipo: 'Acción', texto: '¿Qué estrategia seguiste? ¿Herramientas? ¿Paso a paso?', evaluar: 'Metodología sistemática, debugging tools', excelente: 'Proceso detallado con herramientas', deficiente: 'Soluciones aleatorias' },
      { id: 'pa3', tipo: 'Resultado', texto: '¿Resolviste? ¿Causa raíz? ¿Qué aprendiste?', evaluar: 'Resolución, causa raíz, aprendizaje', excelente: 'Resuelve, explica causa, documenta', deficiente: 'No resolvió' }
    ]
  },
  {
    id: 'ac', nombre: 'Aprendizaje Continuo', icon: TrendingUp, color: 'from-blue-500 to-cyan-600',
    comportamientos: ['Aprende por iniciativa', 'Múltiples recursos', 'Aplica en proyectos'],
    preguntas: [
      { id: 'ac1', tipo: 'Situación', texto: 'Tecnología aprendida por tu cuenta (fuera del currículo). ¿Qué te motivó?', evaluar: 'Motivación intrínseca, relevancia', excelente: 'Aprendió por curiosidad real', deficiente: 'No puede mencionar' },
      { id: 'ac2', tipo: 'Acción', texto: '¿Cómo organizaste tu aprendizaje? ¿Recursos? ¿Dificultades?', evaluar: 'Estrategia, persistencia', excelente: 'Docs, tutoriales, proyectos prácticos', deficiente: 'Videos sin práctica' },
      { id: 'ac3', tipo: 'Resultado', texto: '¿Cómo aplicaste? ¿Sigues usándolo?', evaluar: 'Aplicación práctica, continuidad', excelente: 'Proyectos reales, uso regular', deficiente: 'No terminó' }
    ]
  },
  {
    id: 'md', nombre: 'Manejo Digital', icon: Zap, color: 'from-yellow-500 to-orange-600',
    comportamientos: ['Herramientas profesionales', 'Adopta tecnologías', 'Automatiza'],
    preguntas: [
      { id: 'md1', tipo: 'Situación', texto: 'Herramienta adoptada antes que otros. ¿Cómo la encontraste?', evaluar: 'Proactividad, relevancia', excelente: 'Descubrió en comunidades', deficiente: 'No recuerda' },
      { id: 'md2', tipo: 'Acción', texto: '¿Cómo aprendiste? ¿Compartiste? ¿Resistencia?', evaluar: 'Evangelización, manejo resistencia', excelente: 'Demo al equipo con beneficios', deficiente: 'No compartió' },
      { id: 'md3', tipo: 'Resultado', texto: '¿Impacto? ¿Adoptada? ¿Sigues usando?', evaluar: 'Impacto productividad, adopción', excelente: 'Mejora medible, adoptada', deficiente: 'Sin impacto' }
    ]
  },
  {
    id: 'te', nombre: 'Trabajo en Equipo', icon: Users, color: 'from-green-500 to-emerald-600',
    comportamientos: ['Usa herramientas colaborativas', 'Comunica claramente', 'Acepta feedback'],
    preguntas: [
      { id: 'te1', tipo: 'Situación', texto: 'Proyecto grupal con desacuerdo técnico. ¿Qué pasó?', evaluar: 'Naturaleza conflicto, contexto', excelente: 'Conflicto técnico específico', deficiente: 'No da ejemplo' },
      { id: 'te2', tipo: 'Acción', texto: '¿Tu rol? ¿Estrategia? ¿Cómo decidieron?', evaluar: 'Aproximación datos, consenso', excelente: 'Comparación objetiva, consenso', deficiente: 'Cedió o impuso' },
      { id: 'te3', tipo: 'Resultado', texto: '¿Resultado? ¿Decisión correcta? ¿Aprendiste?', evaluar: 'Resultado, evaluación, aprendizaje', excelente: 'Exitoso, evalúa honestamente', deficiente: 'Vago, no reflexiona' }
    ]
  },
  {
    id: 'ad', nombre: 'Adaptabilidad', icon: Shield, color: 'from-pink-500 to-rose-600',
    comportamientos: ['Pivotea rápido', 'Aprende de errores', 'Busca ayuda'],
    preguntas: [
      { id: 'ad1', tipo: 'Situación', texto: 'Cambio completo de enfoque porque falló el plan. ¿Qué pasó?', evaluar: 'Magnitud cambio, razones', excelente: 'Cambio significativo con razón', deficiente: 'No recuerda' },
      { id: 'ad2', tipo: 'Acción', texto: '¿Reacción? ¿Pasos? ¿Pediste ayuda?', evaluar: 'Resiliencia, plan acción', excelente: 'Investigó, consultó, pivoteó rápido', deficiente: 'Se rindió' },
      { id: 'ad3', tipo: 'Resultado', texto: '¿Completaste? ¿Nueva solución mejor? ¿Aprendiste?', evaluar: 'Finalización, evaluación', excelente: 'Completó, solución mejor', deficiente: 'No completó' }
    ]
  },
  {
    id: 'pr', nombre: 'Proactividad', icon: Target, color: 'from-red-500 to-orange-600',
    comportamientos: ['Identifica problemas', 'Propone mejoras', 'Crea side-projects'],
    preguntas: [
      { id: 'pr1', tipo: 'Situación', texto: 'Mejora técnica por iniciativa propia sin que te lo pidieran.', evaluar: 'Identificación proactiva, relevancia', excelente: 'Identificó ineficiencia real', deficiente: 'No recuerda' },
      { id: 'pr2', tipo: 'Acción', texto: '¿Motivación? ¿Implementación? ¿Presentación?', evaluar: 'Motivación, comunicación', excelente: 'Implementó, presentó con beneficios', deficiente: 'Sin comunicar' },
      { id: 'pr3', tipo: 'Resultado', texto: '¿Adoptada? ¿Impacto? ¿Feedback?', evaluar: 'Adopción, impacto', excelente: 'Adoptada, impacto positivo', deficiente: 'Nadie usó' }
    ]
  },
  {
    id: 'pl', nombre: 'Pensamiento Lateral', icon: Lightbulb, color: 'from-amber-500 to-yellow-600',
    comportamientos: ['Cuestiona suposiciones', 'Genera alternativas', 'Piensa creativamente'],
    preguntas: [
      { id: 'pl1', tipo: 'Escenario', texto: '3 AM sábado. Único dev disponible. Servidor caído, no responde, sin acceso físico, nadie contesta, clientes reportan errores. ¿Qué harías?', evaluar: 'Creatividad bajo presión, alternativas', excelente: 'Monitoring externo, outages proveedor, logs externos, status page, contactos alternativos, rollback', deficiente: 'Esperaría o no sabe' },
      { id: 'pl2', tipo: 'Desafío', texto: 'Dashboard "tiempo real" listo en 3 días (normalmente 3 semanas). CEO presenta a inversores viernes. ¿Cómo abordas?', evaluar: 'Negociación scope, MVP', excelente: 'Identifica KPIs críticos, MVP, no-code tools, cuestiona "tiempo real", valida', deficiente: 'Trabajaría sin dormir o imposible' },
      { id: 'pl3', tipo: 'Optimización', texto: 'Script Python: 10,000 CSVs en 6 horas. Reducir tiempo, NO cambiar lenguaje ni más hardware. ¿Ideas?', evaluar: 'Optimización, creatividad', excelente: 'Múltiples ideas: filtrar archivos, paralelo, pandas optimizado, cachear, perfilar, Numba', deficiente: 'Una idea o Python es lento' }
    ]
  }
];

// Competencias Experimentados
const COMP_EXPERIMENTADOS = [
  {
    id: 'pae', nombre: 'Pensamiento Analítico Avanzado', icon: Brain, color: 'from-purple-500 to-indigo-600',
    comportamientos: ['Diagnostica bajo presión', 'Analiza logs/métricas', 'Postmortems'],
    preguntas: [
      { id: 'pae1', tipo: 'Situación', texto: 'Problema crítico producción sin docs. ¿Sistema e impacto?', evaluar: 'Criticidad, complejidad', excelente: 'Crítico con impacto específico', deficiente: 'Problema menor' },
      { id: 'pae2', tipo: 'Acción', texto: '¿Metodología? ¿Herramientas? ¿Documentación?', evaluar: 'Sistemático, observabilidad', excelente: 'Observabilidad, metodología, postmortem', deficiente: 'Al azar, no documentó' },
      { id: 'pae3', tipo: 'Resultado', texto: '¿Solución? ¿Prevención? ¿MTTR?', evaluar: 'Resolución, prevención', excelente: 'MTTR bajo, causa raíz, alertas', deficiente: 'Temporal, se repitió' }
    ]
  },
  {
    id: 'mc', nombre: 'Manejo de Conflictos', icon: Shield, color: 'from-red-500 to-pink-600',
    comportamientos: ['Separa técnico/personal', 'Argumenta con datos', 'Busca win-win'],
    preguntas: [
      { id: 'mc1', tipo: 'Situación', texto: 'Conflicto importante sobre decisión técnica crítica. ¿Desacuerdo?', evaluar: 'Naturaleza, stakes', excelente: 'Conflicto técnico significativo', deficiente: 'Menor o personal' },
      { id: 'mc2', tipo: 'Acción', texto: '¿Manejo? ¿Estrategias? ¿Resolución?', evaluar: 'Datos, profesionalismo', excelente: 'Comparación objetiva, consenso, POC', deficiente: 'Emocional o cedió' },
      { id: 'mc3', tipo: 'Resultado', texto: '¿Resolución? ¿Impacto relación? ¿Decisión correcta?', evaluar: 'Resolución, relación', excelente: 'Basado datos, relación intacta', deficiente: 'Relación dañada' }
    ]
  },
  {
    id: 'mde', nombre: 'Manejo Digital Avanzado', icon: Zap, color: 'from-yellow-500 to-orange-600',
    comportamientos: ['Evalúa con criterio', 'Arquitecturas escalables', 'DevOps/SRE'],
    preguntas: [
      { id: 'mde1', tipo: 'Situación', texto: 'Tecnología innovadora que mejoró significativamente sistema. ¿Identificación necesidad?', evaluar: 'Identificación proactiva', excelente: 'Problema performance, evaluación', deficiente: 'Hype sin evaluación' },
      { id: 'mde2', tipo: 'Acción', texto: '¿Evaluación? ¿Convencimiento? ¿Desafíos?', evaluar: 'POC, benchmarks, tradeoffs', excelente: 'POC múltiples opciones, comparativa, plan', deficiente: 'Sin evaluar alternativas' },
      { id: 'mde3', tipo: 'Resultado', texto: '¿Resultados medibles? ¿Sigue en uso? ¿Compartiste?', evaluar: 'Impacto medible, adopción', excelente: 'Métricas específicas, en uso, tech talks', deficiente: 'Sin métricas, ya no se usa' }
    ]
  },
  {
    id: 'lt', nombre: 'Liderazgo Técnico', icon: Award, color: 'from-indigo-500 to-purple-600',
    comportamientos: ['Define arquitectura', 'Code reviews', 'Mentoriza'],
    preguntas: [
      { id: 'lt1', tipo: 'Situación', texto: 'Liderazgo técnico proyecto crítico con equipo niveles diferentes. ¿Proyecto?', evaluar: 'Complejidad, diversidad', excelente: 'Complejo, equipo mixto, alta visibilidad', deficiente: 'Pequeño, homogéneo' },
      { id: 'lt2', tipo: 'Acción', texto: '¿Arquitectura y distribución? ¿Manejo niveles? ¿Desafíos?', evaluar: 'Diseño, mentoría', excelente: 'Arquitectura documentada, mentoring, syncs', deficiente: 'Arbitrario, sin mentoría' },
      { id: 'lt3', tipo: 'Resultado', texto: '¿Exitoso? ¿Métricas? ¿Feedback? ¿Crecimiento juniors?', evaluar: 'Objetivos, feedback', excelente: 'Exitoso con métricas, feedback positivo, crecimiento', deficiente: 'Falló, equipo insatisfecho' }
    ]
  },
  {
    id: 'po', nombre: 'Planificación y Organización', icon: Target, color: 'from-green-500 to-teal-600',
    comportamientos: ['Descompone proyectos', 'Estima realísticamente', 'Mitiga riesgos'],
    preguntas: [
      { id: 'po1', tipo: 'Situación', texto: 'Múltiples prioridades conflictivas y deadlines ajustados. ¿Stakes?', evaluar: 'Complejidad, presión', excelente: 'Múltiples críticos simultáneos', deficiente: 'Un proyecto con tiempo' },
      { id: 'po2', tipo: 'Acción', texto: '¿Organización? ¿Herramientas? ¿Priorización? ¿Comunicación?', evaluar: 'Metodología, herramientas', excelente: 'Matriz priorización, Jira, breakdown, updates', deficiente: 'Sin método, no comunicó' },
      { id: 'po3', tipo: 'Resultado', texto: '¿Cumpliste? ¿Qué mejorarías? ¿Resultados?', evaluar: 'Cumplimiento, retrospectiva', excelente: 'Cumplió mayoría, retrospectiva honesta', deficiente: 'Falló, sin reflexión' }
    ]
  },
  {
    id: 'ri', nombre: 'Relaciones Interpersonales', icon: Users, color: 'from-blue-500 to-cyan-600',
    comportamientos: ['Comunica a no-técnicos', 'Entiende negocio', 'Negocia tradeoffs'],
    preguntas: [
      { id: 'ri1', tipo: 'Situación', texto: 'Trabajo con stakeholders no-técnicos (PM, design, sales) para objetivo técnico. ¿Contexto?', evaluar: 'Complejidad cross-funcional', excelente: 'Con no-técnicos, expectativas desalineadas', deficiente: 'Solo ingenieros' },
      { id: 'ri2', tipo: 'Acción', texto: '¿Identificación necesidades? ¿Comunicación? ¿Negociación tradeoffs?', evaluar: 'Discovery, traducción', excelente: 'Preguntas discovery, analogías, MVP', deficiente: 'No preguntó, implementó literal' },
      { id: 'ri3', tipo: 'Resultado', texto: '¿Objetivo logrado? ¿Relación? ¿Colaboraciones futuras?', evaluar: 'Objetivo negocio, relación', excelente: 'Objetivo cumplido, relación mejoró', deficiente: 'No cumplió, relación dañada' }
    ]
  },
  {
    id: 'ple', nombre: 'Pensamiento Lateral Avanzado', icon: Lightbulb, color: 'from-amber-500 to-yellow-600',
    comportamientos: ['Desafía convencional', 'Patrones no obvios', 'Cuestiona requisitos'],
    preguntas: [
      { id: 'ple1', tipo: 'Crisis', texto: 'App timeouts >1000 usuarios. CEO: 50,000 usuarios en 2 semanas. CTO: "reescribir microservicios". 2 semanas, 2 devs. ¿Qué harías?', evaluar: 'Priorización extrema, quick wins', excelente: 'Cuestiona concurrent vs total, load testing, quick wins (cache, CDN, scaling), comunica largo plazo', deficiente: 'Reescribir 24/7 o cancela' },
      { id: 'ple2', tipo: 'Debugging', texto: 'Bug solo producción ~1% aleatorio. No reproducible. Logs no ayudan. Pérdida datos. 3 semanas sin encontrar. ¿Diferente?', evaluar: 'Sistemático, creatividad', excelente: 'Race condition, distributed tracing, logging IDs, correlaciones, shadowing', deficiente: 'Sin cambiar enfoque o acepta' },
      { id: 'ple3', tipo: 'Arquitectura', texto: 'Startup creciendo. Monolito Rails bien. Equipo quiere reescribir microservicios Node.js + K8s "moderno". CTO pregunta tu opinión Senior. ¿Qué dirías?', evaluar: 'Madurez técnica, datos', excelente: 'Pregunta problema, argumenta complejidad microservicios, modularizar monolito, POC, datos > opiniones', deficiente: 'Reescribir todo o nunca cambiar' }
    ]
  }
];

const SistemaEntrevistas = () => {
  const [vista, setVista] = useState('inicio');
  const [candidato, setCandidato] = useState({ nombre: '', cargo: '', exp: null });
  const [compActual, setCompActual] = useState(0);
  const [pregActual, setPregActual] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const [puntos, setPuntos] = useState({});
  const [obs, setObs] = useState('');
  const [inicio, setInicio] = useState(null);
  const [tiempo, setTiempo] = useState(0);
  const [historial, setHistorial] = useState([]);
  const [evaluador, setEvaluador] = useState('');
  const [ayuda, setAyuda] = useState(true);
  const [criterios, setCriterios] = useState(false);

  useEffect(() => {
    const h = localStorage.getItem('historial');
    if (h) setHistorial(JSON.parse(h));
  }, []);

  useEffect(() => {
    if (vista === 'entrevista' && inicio) {
      const int = setInterval(() => setTiempo(Math.floor((Date.now() - inicio) / 1000)), 1000);
      return () => clearInterval(int);
    }
  }, [vista, inicio]);

  const comps = candidato.exp ? COMP_EXPERIMENTADOS : COMP_PRACTICANTES;
  const compActiva = comps[compActual];
  const pregActiva = compActiva?.preguntas[pregActual];

  const iniciar = () => {
    if (!candidato.nombre || !candidato.cargo || candidato.exp === null || !evaluador) {
      alert('Completa todos los campos');
      return;
    }
    setVista('entrevista');
    setInicio(Date.now());
  };

  const siguiente = () => {
    const clave = `${compActiva.id}-${pregActiva.id}`;
    if (!respuestas[clave] || !puntos[clave]) {
      alert('Completa respuesta y puntuación');
      return;
    }
    if (pregActual < compActiva.preguntas.length - 1) {
      setPregActual(pregActual + 1);
    } else if (compActual < comps.length - 1) {
      setCompActual(compActual + 1);
      setPregActual(0);
    } else {
      finalizar();
    }
  };

  const finalizar = () => {
    const total = Math.floor((Date.now() - inicio) / 1000);
    let sumaPts = 0, cantPreg = 0;
    comps.forEach(c => {
      c.preguntas.forEach(p => {
        const k = `${c.id}-${p.id}`;
        if (puntos[k]) {
          sumaPts += puntos[k];
          cantPreg++;
        }
      });
    });
    const final = cantPreg > 0 ? Math.round((sumaPts / (cantPreg * 5)) * 100) : 0;
    const nueva = {
      id: Date.now(),
      fecha: new Date().toISOString(),
      candidato, evaluador, respuestas, puntos, obs,
      puntuacionFinal: final, tiempoTotal: total
    };
    const nuevoHist = [...historial, nueva];
    setHistorial(nuevoHist);
    localStorage.setItem('historial', JSON.stringify(nuevoHist));
    setVista('resultados');
  };

  const calcFinal = () => {
    let suma = 0, cant = 0;
    comps.forEach(c => {
      c.preguntas.forEach(p => {
        const k = `${c.id}-${p.id}`;
        if (puntos[k]) {
          suma += puntos[k];
          cant++;
        }
      });
    });
    return cant > 0 ? Math.round((suma / (cant * 5)) * 100) : 0;
  };

  const getRecom = (p) => {
    if (p >= 85) return { texto: 'ALTAMENTE RECOMENDADO', color: 'bg-green-600', icon: CheckCircle };
    if (p >= 70) return { texto: 'RECOMENDADO', color: 'bg-blue-600', icon: CheckCircle };
    if (p >= 55) return { texto: 'RECOMENDADO CON RESERVAS', color: 'bg-yellow-600', icon: AlertCircle };
    return { texto: 'NO RECOMENDADO', color: 'bg-red-600', icon: AlertCircle };
  };

  const formatTiempo = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const reiniciar = () => {
    setCandidato({ nombre: '', cargo: '', exp: null });
    setCompActual(0);
    setPregActual(0);
    setRespuestas({});
    setPuntos({});
    setObs('');
    setInicio(null);
    setTiempo(0);
    setEvaluador('');
    setAyuda(true);
    setVista('inicio');
  };

  const descargar = () => {
    const pFinal = calcFinal();
    const rec = getRecom(pFinal);
    let txt = `
═══════════════════════════════════════
  REPORTE EVALUACIÓN - ENTREVISTA TIC
═══════════════════════════════════════

CANDIDATO
─────────────────────────────────────
Nombre: ${candidato.nombre}
Cargo: ${candidato.cargo}
Experiencia: ${candidato.exp ? 'Con experiencia' : 'Practicante'}
Evaluador: ${evaluador}
Fecha: ${new Date().toLocaleDateString('es-ES')}
Tiempo: ${formatTiempo(Math.floor((Date.now() - inicio) / 1000))}

PUNTUACIÓN: ${pFinal}/100
RECOMENDACIÓN: ${rec.texto}

COMPETENCIAS
═══════════════════════════════════════
`;
    comps.forEach((c, i) => {
      let sumaC = 0, cantC = 0;
      txt += `\n${i + 1}. ${c.nombre.toUpperCase()}\n${'─'.repeat(40)}\n`;
      c.preguntas.forEach((p, j) => {
        const k = `${c.id}-${p.id}`;
        const r = respuestas[k] || 'Sin respuesta';
        const pt = puntos[k] || 0;
        sumaC += pt;
        cantC++;
        const crit = CRITERIOS[pt] || {};
        txt += `\nP${j + 1} [${p.tipo}]\n${p.texto}\n\nRespuesta:\n${r}\n\nPuntuación: ${pt}/5 - ${crit.label}\n`;
      });
      const prom = cantC > 0 ? (sumaC / cantC).toFixed(1) : 0;
      txt += `\n➤ Promedio: ${prom}/5 (${Math.round((prom / 5) * 100)}%)\n\n`;
    });
    txt += `\nOBSERVACIONES\n${'─'.repeat(40)}\n${obs || 'Sin observaciones'}\n\n${'═'.repeat(40)}\nSistema TechHire - Metodología STAR\n${'═'.repeat(40)}\n`;
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Entrevista_${candidato.nombre.replace(/\s+/g, '_')}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // VISTA INICIO
  if (vista === 'inicio') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <Briefcase className="w-6 h-6 sm:w-7 sm:h-7 text-purple-700" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black">TechHire</h1>
                  <p className="text-purple-200 text-xs sm:text-sm font-medium">Sistema Evaluación TIC</p>
                </div>
              </div>
              <button onClick={() => setVista('historial')} className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold">
                <History className="w-4 h-4" />
                <span>Historial</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-700 px-6 sm:px-10 py-8 sm:py-12 text-white">
              <h2 className="text-2xl sm:text-3xl font-black mb-2">Nueva Entrevista</h2>
              <p className="text-purple-100 text-sm sm:text-base">Metodología STAR para evaluación integral</p>
            </div>

            <div className="px-6 sm:px-10 py-6 sm:py-10 space-y-6">
              <div>
                <label className="block text-gray-700 font-bold mb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-purple-600" />
                  Evaluador
                </label>
                <input type="text" value={evaluador} onChange={(e) => setEvaluador(e.target.value)} placeholder="Tu nombre" className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100" />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-purple-600" />
                  Candidato
                </label>
                <input type="text" value={candidato.nombre} onChange={(e) => setCandidato({ ...candidato, nombre: e.target.value })} placeholder="Nombre candidato" className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100" />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-purple-600" />
                  Cargo
                </label>
                <input type="text" value={candidato.cargo} onChange={(e) => setCandidato({ ...candidato, cargo: e.target.value })} placeholder="Ej: Desarrollador Frontend" className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100" />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-3">¿Tiene experiencia laboral?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={() => setCandidato({ ...candidato, exp: false })} className={`px-6 py-4 rounded-xl border-2 font-bold ${candidato.exp === false ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-gray-300 text-gray-700'}`}>
                    <Award className="w-6 h-6 mx-auto mb-2" />
                    No (Practicante)
                  </button>
                  <button onClick={() => setCandidato({ ...candidato, exp: true })} className={`px-6 py-4 rounded-xl border-2 font-bold ${candidato.exp === true ? 'bg-purple-600 text-white border-purple-600' : 'bg-white border-gray-300 text-gray-700'}`}>
                    <Briefcase className="w-6 h-6 mx-auto mb-2" />
                    Sí (Con experiencia)
                  </button>
                </div>
              </div>

              {candidato.exp !== null && (
                <div className={`p-4 rounded-xl ${candidato.exp ? 'bg-purple-50 border-2 border-purple-200' : 'bg-blue-50 border-2 border-blue-200'}`}>
                  <p className="text-xs sm:text-sm font-semibold text-gray-700">
                    {candidato.exp ? '📊 7 competencias avanzadas + Pensamiento Lateral' : '🎯 7 competencias fundamentales + Pensamiento Lateral'}
                  </p>
                </div>
              )}

              <button onClick={iniciar} disabled={!candidato.nombre || !candidato.cargo || candidato.exp === null || !evaluador} className="w-full bg-gradient-to-r from-purple-600 to-indigo-700 text-white px-6 py-4 rounded-xl font-black text-lg disabled:opacity-50 flex items-center justify-center gap-2 shadow-xl">
                Iniciar Entrevista
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VISTA ENTREVISTA
  if (vista === 'entrevista') {
    const progreso = ((compActual * 3 + pregActual) / (comps.length * 3)) * 100;
    const Icon = compActiva.icon;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="bg-white border-b-2 border-purple-100 sticky top-0 z-50 shadow-lg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-gray-800">{candidato.nombre}</h2>
                <p className="text-purple-600 font-semibold text-sm">{candidato.cargo}</p>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <div className="flex items-center gap-2 bg-purple-100 px-3 sm:px-4 py-2 rounded-lg">
                  <Clock className="w-4 h-4 text-purple-700" />
                  <span className="text-base sm:text-lg font-black text-purple-900 tabular-nums">{formatTiempo(tiempo)}</span>
                </div>
                <button onClick={() => setAyuda(!ayuda)} className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold ${ayuda ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  <HelpCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">Ayuda</span>
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full transition-all" style={{ width: `${progreso}%` }}></div>
              </div>
              <p className="text-xs font-bold text-gray-600 mt-1 text-center">{Math.round(progreso)}% • Comp {compActual + 1}/{comps.length} • Preg {pregActual + 1}/3</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className={`bg-gradient-to-r ${compActiva.color} px-6 py-5 text-white`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black">{compActiva.nombre}</h3>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="inline-block bg-indigo-100 text-indigo-800 px-4 py-1 rounded-full text-xs font-bold mb-4">{pregActiva.tipo}</div>
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-4 sm:p-6 mb-6">
                    <p className="text-base sm:text-lg font-bold text-gray-800 leading-relaxed">{pregActiva.texto}</p>
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2">Respuesta del Candidato</label>
                    <textarea value={respuestas[`${compActiva.id}-${pregActiva.id}`] || ''} onChange={(e) => setRespuestas({ ...respuestas, [`${compActiva.id}-${pregActiva.id}`]: e.target.value })} placeholder="Escribe la respuesta..." rows={6} className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 resize-none" />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-gray-700 font-bold">Evaluación</label>
                      <button onClick={() => setCriterios(!criterios)} className="text-xs font-semibold text-purple-600 flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        {criterios ? 'Ocultar' : 'Ver'} Criterios
                      </button>
                    </div>

                    {criterios && (
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-3 mb-4 space-y-2 text-xs">
                        {Object.entries(CRITERIOS).reverse().map(([p, c]) => (
                          <div key={p} className={`flex gap-2 p-2 rounded ${c.bg}`}>
                            <span className={`font-black ${c.color} min-w-[1.5rem]`}>{p}</span>
                            <div>
                              <div className={`font-bold ${c.color}`}>{c.label}</div>
                              <div className="text-gray-600">{c.detalles}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map(p => (
                        <button key={p} onClick={() => setPuntos({ ...puntos, [`${compActiva.id}-${pregActiva.id}`]: p })} className={`p-4 rounded-xl border-2 transition ${puntos[`${compActiva.id}-${pregActiva.id}`] === p ? 'bg-purple-600 text-white border-purple-600 shadow-lg' : 'bg-white border-gray-300 text-gray-700'}`}>
                          <div className="text-2xl font-black">{p}</div>
                          <div className="text-[10px] font-bold mt-1">{CRITERIOS[p].label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button onClick={siguiente} className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-700 text-white px-6 py-4 rounded-xl font-black flex items-center justify-center gap-2 shadow-xl">
                    {compActual === comps.length - 1 && pregActual === 2 ? 'Finalizar' : 'Siguiente'}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {compActual === comps.length - 1 && pregActual === 2 && (
                <div className="bg-white rounded-2xl shadow-xl p-6 mt-4">
                  <h4 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-600" />
                    Observaciones Adicionales
                  </h4>
                  <textarea value={obs} onChange={(e) => setObs(e.target.value)} placeholder="Red flags, highlights, recomendaciones..." rows={4} className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-600 focus:ring-4 focus:ring-purple-100 resize-none" />
                </div>
              )}
            </div>

            {ayuda && (
              <div className="lg:col-span-1">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-xl border-2 border-blue-200 p-4 sm:p-6 sticky top-24">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-black text-gray-800">Guía</h3>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1 flex items-center gap-1">
                        <Target className="w-3 h-3 text-blue-600" />
                        Qué Evaluar
                      </h4>
                      <p className="text-gray-700">{pregActiva.evaluar}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-green-700 mb-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Excelente (5)
                      </h4>
                      <p className="text-gray-700 bg-green-50 p-2 rounded-lg border border-green-200 text-xs">{pregActiva.excelente}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-red-700 mb-1 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        Deficiente (1)
                      </h4>
                      <p className="text-gray-700 bg-red-50 p-2 rounded-lg border border-red-200 text-xs">{pregActiva.deficiente}</p>
                    </div>

                    <div className="border-t-2 border-blue-200 pt-3">
                      <h4 className="font-bold text-gray-800 mb-2 text-xs">Comportamientos:</h4>
                      <ul className="space-y-1">
                        {compActiva.comportamientos.map((c, i) => (
                          <li key={i} className="text-xs text-gray-700 flex items-start gap-1">
                            <span className="text-blue-600">✓</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // VISTA RESULTADOS
  if (vista === 'resultados') {
    const pFinal = calcFinal();
    const rec = getRecom(pFinal);
    const IconRec = rec.icon;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-6 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-black text-gray-800 mb-2">Resultados</h1>
            <p className="text-gray-600 font-semibold">Análisis metodología STAR</p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-6">
            <div className={`${rec.color} px-8 py-8 text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black mb-1">{candidato.nombre}</h2>
                  <p className="text-lg font-semibold">{candidato.cargo}</p>
                  <p className="text-sm opacity-90 mt-1">Evaluado por: {evaluador}</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl sm:text-6xl font-black">{pFinal}</div>
                  <div className="text-xl font-bold">/100</div>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className={`${rec.color} text-white rounded-xl p-6 mb-8 flex items-center gap-4`}>
                <IconRec className="w-12 h-12 flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-black mb-1">{rec.texto}</h3>
                  <p className="opacity-90">
                    {pFinal >= 85 && 'Candidato excepcional con todas las competencias'}
                    {pFinal >= 70 && pFinal < 85 && 'Candidato sólido con buen potencial'}
                    {pFinal >= 55 && pFinal < 70 && 'Candidato con áreas a fortalecer'}
                    {pFinal < 55 && 'No cumple estándares mínimos'}
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-black text-gray-800 mb-4">Evaluación por Competencias</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {comps.map((c, i) => {
                  let suma = 0, cant = 0;
                  c.preguntas.forEach(p => {
                    const k = `${c.id}-${p.id}`;
                    if (puntos[k]) {
                      suma += puntos[k];
                      cant++;
                    }
                  });
                  const prom = cant > 0 ? (suma / cant).toFixed(1) : 0;
                  const porc = (prom / 5) * 100;
                  const IconC = c.icon;
                  return (
                    <div key={i} className="bg-gray-50 rounded-xl p-4 border-2 border-purple-100">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-10 h-10 bg-gradient-to-r ${c.color} rounded-lg flex items-center justify-center`}>
                            <IconC className="w-5 h-5 text-white" />
                          </div>
                          <h4 className="font-black text-gray-800 text-sm">{c.nombre}</h4>
                        </div>
                        <div className="text-xl font-black text-purple-700">{prom}/5</div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`bg-gradient-to-r ${c.color} h-full rounded-full transition-all`} style={{ width: `${porc}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {obs && (
                <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6 mb-8">
                  <h3 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-600" />
                    Observaciones
                  </h3>
                  <p className="text-gray-700 whitespace-pre-wrap">{obs}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button onClick={descargar} className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg">
                  <Download className="w-5 h-5" />
                  Descargar
                </button>
                <button onClick={reiniciar} className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-xl font-bold shadow-lg">
                  Nueva Entrevista
                </button>
                <button onClick={() => setVista('historial')} className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg">
                  <History className="w-5 h-5" />
                  Historial
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VISTA HISTORIAL
  if (vista === 'historial') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-6 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-800 mb-1">Historial</h1>
              <p className="text-gray-600 font-semibold">{historial.length} entrevista{historial.length !== 1 ? 's' : ''}</p>
            </div>
            <button onClick={reiniciar} className="bg-purple-600 hover:bg-purple-700 text-white px-4 sm:px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg text-sm sm:text-base">
              <ChevronRight className="w-5 h-5 rotate-180" />
              Volver
            </button>
          </div>

          {historial.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xl p-12 sm:p-20 text-center">
              <History className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-black text-gray-800 mb-2">Sin entrevistas</h3>
              <p className="text-gray-600 mb-6">Comienza realizando tu primera entrevista</p>
              <button onClick={reiniciar} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-black inline-flex items-center gap-2 shadow-xl">
                Nueva Entrevista
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {historial.slice().reverse().map(e => {
                const rec = getRecom(e.puntuacionFinal);
                const fecha = new Date(e.fecha);
                return (
                  <div key={e.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
                    <div className="flex flex-col sm:flex-row">
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-black text-gray-800">{e.candidato.nombre}</h3>
                            <p className="text-purple-600 font-bold">{e.candidato.cargo}</p>
                            <p className="text-gray-500 text-sm mt-1">Por: {e.evaluador}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-gray-500 font-semibold">{fecha.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div>
                            <div className="text-xs text-gray-500 font-semibold mb-1">Puntuación</div>
                            <div className="text-3xl font-black text-purple-700">{e.puntuacionFinal}/100</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 font-semibold mb-1">Duración</div>
                            <div className="text-xl font-black text-gray-700">{formatTiempo(e.tiempoTotal)}</div>
                          </div>
                        </div>
                      </div>
                      <div className={`${rec.color} w-full sm:w-48 flex flex-col items-center justify-center text-white p-6`}>
                        <rec.icon className="w-12 h-12 mb-2" />
                        <div className="text-center font-black text-sm leading-tight">{rec.texto}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default SistemaEntrevistas;
