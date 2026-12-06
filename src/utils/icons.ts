/**
 * Iconos de la interfaz con Line Awesome (Icons8).
 * Mantiene los nombres usados por los componentes para que el cambio de set
 * sea centralizado: todos los iconos se renderizan con `LaIcon`.
 */
import { defineComponent, h } from 'vue'
import { LaIcon } from 'line-awesome/vue'
import type { IconData } from 'line-awesome'
import {
  lasArrowLeft, lasArrowRight, lasBalanceScale, lasBars, lasBookOpen,
  lasBriefcase, lasBuilding, lasBullhorn, lasCalendarAlt, lasChalkboardTeacher,
  lasCheckCircle, lasChevronDown, lasChevronLeft, lasChevronRight,
  lasClipboardCheck, lasClock, lasComments, lasDoorOpen, lasEnvelope,
  lasExclamationTriangle, lasExternalLinkAlt, lasFileAlt, lasFileSignature,
  lasFilter, lasGraduationCap, lasHandHoldingHeart, lasHandshake, lasHardHat,
  lasHeartbeat, lasHome, lasImage, lasInfoCircle, lasKey, lasLandmark,
  lasLightbulb, lasListUl, lasLock, lasMagic, lasNewspaper, lasPrint,
  lasQuestionCircle, lasSchool, lasSearch, lasShareAlt, lasShieldAlt,
  lasSyncAlt, lasTimes, lasTimesCircle, lasToilet, lasUsers, lasVoteYea,
  lasLink, lasCopy, labWhatsapp, labTelegram, labInstagram, labFacebookF,
} from 'line-awesome'

function icono(iconData: IconData) {
  return defineComponent({
    name: 'Icons8Icon',
    inheritAttrs: false,
    setup(_, { attrs }) {
      return () => h(LaIcon, {
        icon: iconData,
        ...attrs,
        class: ['la-icon', attrs.class as string | undefined],
      })
    },
  })
}

export const AlertTriangle = icono(lasExclamationTriangle)
export const ArrowLeft = icono(lasArrowLeft)
export const ArrowRight = icono(lasArrowRight)
export const BookOpen = icono(lasBookOpen)
export const Briefcase = icono(lasBriefcase)
export const Building2 = icono(lasBuilding)
export const Calendar = icono(lasCalendarAlt)
export const CheckCircle = icono(lasCheckCircle)
export const ChevronDown = icono(lasChevronDown)
export const ChevronLeft = icono(lasChevronLeft)
export const ChevronRight = icono(lasChevronRight)
export const ClipboardCheck = icono(lasClipboardCheck)
export const Clock = icono(lasClock)
export const Construction = icono(lasHardHat)
export const ExternalLink = icono(lasExternalLinkAlt)
export const FileText = icono(lasFileAlt)
export const Filter = icono(lasFilter)
export const GraduationCap = icono(lasGraduationCap)
export const HeartHandshake = icono(lasHandshake)
export const HeartPulse = icono(lasHeartbeat)
export const HelpCircle = icono(lasQuestionCircle)
export const House = icono(lasHome)
export const Image = icono(lasImage)
export const Lightbulb = icono(lasLightbulb)
export const Lock = icono(lasLock)
export const Megaphone = icono(lasBullhorn)
export const Menu = icono(lasBars)
export const Newspaper = icono(lasNewspaper)
export const Presentation = icono(lasChalkboardTeacher)
export const Printer = icono(lasPrint)
export const RefreshCw = icono(lasSyncAlt)
export const Scale = icono(lasBalanceScale)
export const School = icono(lasSchool)
export const Search = icono(lasSearch)
export const Share2 = icono(lasShareAlt)
export const Shield = icono(lasShieldAlt)
export const ShieldAlert = icono(lasExclamationTriangle)
export const ShieldCheck = icono(lasCheckCircle)
export const Sparkles = icono(lasMagic)
export const Users = icono(lasUsers)
export const Vote = icono(lasVoteYea)
export const X = icono(lasTimes)
export const XCircle = icono(lasTimesCircle)
export const Comments = icono(lasComments)
export const DoorOpen = icono(lasDoorOpen)
export const Mail = icono(lasEnvelope)
export const FileSignature = icono(lasFileSignature)
export const HandHeart = icono(lasHandHoldingHeart)
export const Info = icono(lasInfoCircle)
export const Key = icono(lasKey)
export const Landmark = icono(lasLandmark)
export const List = icono(lasListUl)
export const Toilet = icono(lasToilet)
export const WhatsApp = icono(labWhatsapp)
export const Telegram = icono(labTelegram)
export const Instagram = icono(labInstagram)
export const Facebook = icono(labFacebookF)
export const Link = icono(lasLink)
export const Copy = icono(lasCopy)
