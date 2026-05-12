export interface ServiceInfo {
  slug: string
  icon: string
  titleKey: string
  shortDescKey: string
  fullDescKey: string
  includesKeys: string[]
  valueAddedKey?: string
}

export const SERVICES: ServiceInfo[] = [
  {
    slug: 'hseq',
    icon: 'Shield',
    titleKey: 'services.hseq.title',
    shortDescKey: 'services.hseq.short',
    fullDescKey: 'services.hseq.full',
    includesKeys: [
      'services.hseq.inc1', 'services.hseq.inc2', 'services.hseq.inc3',
      'services.hseq.inc4', 'services.hseq.inc5', 'services.hseq.inc6',
      'services.hseq.inc7', 'services.hseq.inc8', 'services.hseq.inc9',
    ],
  },
  {
    slug: 'sgsst',
    icon: 'ClipboardCheck',
    titleKey: 'services.sgsst.title',
    shortDescKey: 'services.sgsst.short',
    fullDescKey: 'services.sgsst.full',
    includesKeys: [
      'services.sgsst.inc1', 'services.sgsst.inc2', 'services.sgsst.inc3',
      'services.sgsst.inc4', 'services.sgsst.inc5', 'services.sgsst.inc6',
      'services.sgsst.inc7', 'services.sgsst.inc8', 'services.sgsst.inc9',
      'services.sgsst.inc10', 'services.sgsst.inc11', 'services.sgsst.inc12',
      'services.sgsst.inc13', 'services.sgsst.inc14',
    ],
    valueAddedKey: 'services.sgsst.value',
  },
  {
    slug: 'documentacion',
    icon: 'FileText',
    titleKey: 'services.doc.title',
    shortDescKey: 'services.doc.short',
    fullDescKey: 'services.doc.full',
    includesKeys: [
      'services.doc.inc1', 'services.doc.inc2', 'services.doc.inc3',
      'services.doc.inc4', 'services.doc.inc5', 'services.doc.inc6',
      'services.doc.inc7', 'services.doc.inc8', 'services.doc.inc9',
    ],
    valueAddedKey: 'services.doc.value',
  },
  {
    slug: 'inspecciones',
    icon: 'Search',
    titleKey: 'services.insp.title',
    shortDescKey: 'services.insp.short',
    fullDescKey: 'services.insp.full',
    includesKeys: [
      'services.insp.inc1', 'services.insp.inc2', 'services.insp.inc3',
      'services.insp.inc4', 'services.insp.inc5',
    ],
    valueAddedKey: 'services.insp.value',
  },
  {
    slug: 'formacion',
    icon: 'GraduationCap',
    titleKey: 'services.form.title',
    shortDescKey: 'services.form.short',
    fullDescKey: 'services.form.full',
    includesKeys: [
      'services.form.inc1', 'services.form.inc2', 'services.form.inc3',
      'services.form.inc4', 'services.form.inc5',
    ],
    valueAddedKey: 'services.form.value',
  },
  {
    slug: 'vigilancia',
    icon: 'HeartPulse',
    titleKey: 'services.vig.title',
    shortDescKey: 'services.vig.short',
    fullDescKey: 'services.vig.full',
    includesKeys: [
      'services.vig.inc1', 'services.vig.inc2', 'services.vig.inc3',
      'services.vig.inc4',
    ],
  },
  {
    slug: 'monitoreos',
    icon: 'Activity',
    titleKey: 'services.mon.title',
    shortDescKey: 'services.mon.short',
    fullDescKey: 'services.mon.full',
    includesKeys: [
      'services.mon.inc1', 'services.mon.inc2', 'services.mon.inc3',
      'services.mon.inc4', 'services.mon.inc5',
    ],
  },
  {
    slug: 'auditorias',
    icon: 'CheckCircle',
    titleKey: 'services.aud.title',
    shortDescKey: 'services.aud.short',
    fullDescKey: 'services.aud.full',
    includesKeys: [
      'services.aud.inc1', 'services.aud.inc2', 'services.aud.inc3',
      'services.aud.inc4',
    ],
  },
  {
    slug: 'incendio',
    icon: 'Flame',
    titleKey: 'services.fire.title',
    shortDescKey: 'services.fire.short',
    fullDescKey: 'services.fire.full',
    includesKeys: [
      'services.fire.inc1', 'services.fire.inc2', 'services.fire.inc3',
      'services.fire.inc4',
    ],
  },
  {
    slug: 'activaciones',
    icon: 'Sparkles',
    titleKey: 'services.act.title',
    shortDescKey: 'services.act.short',
    fullDescKey: 'services.act.full',
    includesKeys: [
      'services.act.inc1', 'services.act.inc2', 'services.act.inc3',
    ],
  },
]
