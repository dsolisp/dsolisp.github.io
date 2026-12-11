export type Locale = 'es' | 'en'

export interface ProjectCopy {
  tagline: string
  description: string
}

export interface Messages {
  metaTitle: string
  metaDescription: string
  nav: {
    sectionsAria: string
    menu: string
    ciLab: string
    gavel: string
    suitrun: string
    projects: string
    about: string
    architecture: string
    resume: string
    linkedin: string
    actionsAria: string
  }
  theme: {
    toDark: string
    toLight: string
    aria: string
  }
  lang: {
    toEn: string
    toEs: string
    aria: string
  }
  hero: {
    remoteReady: string
    title: string
    pitch: string
    ctaCi: string
    ctaGavel: string
    ctaGavelCase: string
  }
  highlights: {
    aria: string
    publicRepos: string
    stacks: string
    frameworks: string
    testTypes: string
  }
  ciLab: {
    title: string
    intro: string
    loading: string
    apiError: string
    noRuns: string
    allRuns: string
    allure: string
    report: string
    staleNightly: string
    tests: string
  }
  gavel: {
    title: string
    intro: string
    onNpm: string
    summary: string
    caseLabel: string
    metrics: { value: string; label: string }[]
    decision: string
    repository: string
    npmCta: string
    caseCta: string
    bailiffStatus: string
    bailiffSummary: string
    bailiffDoc: string
  }
  suitrun: {
    title: string
    intro: string
    openSource: string
    summary: string
    highlights: string[]
    repoCta: string
    codespacesCta: string
    stackAria: string
  }
  gavelCase: {
    documentTitle: string
    documentDescription: string
    eyebrow: string
    title: string
    lede: string
    ctaAria: string
    backHome: string
    problemTitle: string
    problem: string
    approachTitle: string
    approach: string
    constitution: string[]
    engagementTitle: string
    metricsAria: string
    proofTitle: string
    proof: string
  }
  architecture: {
    title: string
    intro: string
    parallelAria: string
    detailsSummary: string
    footnoteBefore: string
    footnoteMid: string
    footnoteGithub: string
    footnoteDash: string
    stages: { step: string; title: string; description: string }[]
  }
  projects: {
    title: string
    intro: string
    also: string
    sourceOnRequest: string
    items: Record<string, ProjectCopy>
  }
  about: {
    title: string
    intro: string
    skillsAria: string
    groups: { heading: string; items: string[] }[]
  }
  footer: {
    linksAria: string
    resume: string
    dashboard: string
    noteBefore: string
    source: string
  }
  cyberEgg: {
    hintTitle: string
    hint: string
    kicker: string
    title: string
    line: string
    tag: string
    close: string
  }
}
