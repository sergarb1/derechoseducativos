/**
 * Iconos y colores por temática de FAQ.
 * Se usan en la página de preguntas frecuentes y en FaqCard.
 */
import type { Component } from 'vue'
import {
  Scale, ClipboardCheck, Megaphone, Users, ShieldAlert, Lock,
  HeartHandshake, HeartPulse, School, Briefcase, ShieldCheck, Vote,
  HelpCircle, GraduationCap, House, Presentation,
} from '@/utils/icons'
import type { Colectivo } from '@/types'

export interface TemaVisual {
  icon: Component
  bg: string
  text: string
  border: string
}

const TEMA_POR_DEFECTO: TemaVisual = {
  icon: HelpCircle,
  bg: 'bg-gray-50',
  text: 'text-gray-500',
  border: 'border-gray-200',
}

const TEMAS: Record<string, TemaVisual> = {
  'derechos-y-deberes':    { icon: Scale,          bg: 'bg-petrol-50',   text: 'text-petrol-600',   border: 'border-petrol-100' },
  'evaluacion':            { icon: ClipboardCheck, bg: 'bg-teal-50',     text: 'text-teal-600',     border: 'border-teal-100' },
  'reclamaciones':         { icon: Megaphone,      bg: 'bg-amber-50',    text: 'text-amber-600',    border: 'border-amber-100' },
  'convivencia':           { icon: Users,          bg: 'bg-sky-50',      text: 'text-sky-600',      border: 'border-sky-100' },
  'acoso-escolar':         { icon: ShieldAlert,    bg: 'bg-red-50',      text: 'text-red-500',      border: 'border-red-100' },
  'proteccion-datos':      { icon: Lock,           bg: 'bg-indigo-50',   text: 'text-indigo-600',   border: 'border-indigo-100' },
  'atencion-diversidad':   { icon: HeartHandshake, bg: 'bg-rose-50',     text: 'text-rose-500',     border: 'border-rose-100' },
  'accidentes-escolares':  { icon: HeartPulse,     bg: 'bg-orange-50',   text: 'text-orange-600',   border: 'border-orange-100' },
  'escolarizacion':        { icon: School,         bg: 'bg-green-50',    text: 'text-green-600',    border: 'border-green-100' },
  'formacion-profesional': { icon: Briefcase,      bg: 'bg-violet-50',   text: 'text-violet-600',   border: 'border-violet-100' },
  'proteccion-juridica':   { icon: ShieldCheck,    bg: 'bg-emerald-50',  text: 'text-emerald-600',  border: 'border-emerald-100' },
  'participacion':         { icon: Vote,           bg: 'bg-cyan-50',     text: 'text-cyan-600',     border: 'border-cyan-100' },
}

export function temaDe(categoriaId?: string): TemaVisual {
  return (categoriaId && TEMAS[categoriaId]) || TEMA_POR_DEFECTO
}

export const ICONO_COLECTIVO: Record<Colectivo, Component> = {
  alumnado:    GraduationCap,
  familias:    House,
  profesorado: Presentation,
}
