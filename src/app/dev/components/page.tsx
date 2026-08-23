import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import { Button } from '@/components/core/Button'
import { DisclosureSection } from '@/components/core/DisclosureSection'
import { Icon } from '@/components/core/Icon'
import { StatusBadge } from '@/components/core/StatusBadge'
import { tr } from '@/i18n/tr'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: tr.dev.components.title,
  robots: {
    index: false,
    follow: false,
  },
}

/* Teknik SVG geometrisi — görünür metin değildir, i18n'e taşınmaz. */
const searchGlyph = (
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </>
)

function ButtonExamples() {
  return (
    <>
      <Button type="button">{tr.dev.components.button.primaryMd}</Button>
      <Button type="button" size="lg">
        {tr.dev.components.button.primaryLg}
      </Button>
      <Button type="button" variant="secondary">
        {tr.dev.components.button.secondary}
      </Button>
      <Button type="button" variant="danger">
        {tr.dev.components.button.danger}
      </Button>
      <Button type="button" variant="ghost">
        {tr.dev.components.button.ghost}
      </Button>
      <Button type="button" disabled>
        {tr.dev.components.button.disabled}
      </Button>
    </>
  )
}

function IconExamples() {
  return (
    <>
      <span className={styles.iconExample}>
        <Icon size="sm">{searchGlyph}</Icon>
        <span className={styles.iconLabel}>
          {tr.dev.components.icon.sizeSm}
        </span>
      </span>
      <span className={styles.iconExample}>
        <Icon size="md">{searchGlyph}</Icon>
        <span className={styles.iconLabel}>
          {tr.dev.components.icon.sizeMd}
        </span>
      </span>
      <span className={styles.iconExample}>
        <Icon size="lg">{searchGlyph}</Icon>
        <span className={styles.iconLabel}>
          {tr.dev.components.icon.sizeLg}
        </span>
      </span>
      <span className={styles.iconExample}>
        <Icon>{searchGlyph}</Icon>
        <span className={styles.iconLabel}>
          {tr.dev.components.icon.decorative}
        </span>
      </span>
      <span className={styles.iconExample}>
        <Icon label={tr.dev.components.icon.searchLabel}>{searchGlyph}</Icon>
        <span className={styles.iconLabel}>
          {tr.dev.components.icon.meaningful}
        </span>
      </span>
    </>
  )
}

function StatusBadgeExamples() {
  return (
    <>
      <StatusBadge tone="success">
        {tr.dev.components.statusBadge.success}
      </StatusBadge>
      <StatusBadge tone="warning">
        {tr.dev.components.statusBadge.warning}
      </StatusBadge>
      <StatusBadge tone="error">
        {tr.dev.components.statusBadge.error}
      </StatusBadge>
      <StatusBadge tone="info">
        {tr.dev.components.statusBadge.info}
      </StatusBadge>
      <StatusBadge tone="neutral">
        {tr.dev.components.statusBadge.neutral}
      </StatusBadge>
    </>
  )
}

function DisclosureExamples() {
  return (
    <>
      <DisclosureSection summary={tr.dev.components.disclosure.closedSummary}>
        {tr.dev.components.disclosure.closedContent}
      </DisclosureSection>
      <DisclosureSection
        summary={tr.dev.components.disclosure.openSummary}
        open
      >
        {tr.dev.components.disclosure.openContent}
      </DisclosureSection>
    </>
  )
}

export default async function ComponentsShowcasePage() {
  // Request-time render'a zorlar; env kararı build'e gömülmez.
  await connection()

  if (
    process.env.NODE_ENV === 'production' &&
    process.env.COMPONENT_SHOWCASE !== '1'
  ) {
    notFound()
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>{tr.dev.components.title}</h1>
      <p className={styles.intro}>{tr.dev.components.intro}</p>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>
          {tr.dev.components.sections.button}
        </h2>
        <div className={styles.contextGrid}>
          <div className={styles.panel}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onBackground}
            </p>
            <div className={styles.row}>
              <ButtonExamples />
            </div>
          </div>
          <div className={styles.panelSurface}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onSurface}
            </p>
            <div className={styles.row}>
              <ButtonExamples />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>
          {tr.dev.components.sections.icon}
        </h2>
        <div className={styles.contextGrid}>
          <div className={styles.panel}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onBackground}
            </p>
            <div className={styles.row}>
              <IconExamples />
            </div>
          </div>
          <div className={styles.panelSurface}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onSurface}
            </p>
            <div className={styles.row}>
              <IconExamples />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>
          {tr.dev.components.sections.statusBadge}
        </h2>
        <div className={styles.contextGrid}>
          <div className={styles.panel}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onBackground}
            </p>
            <div className={styles.row}>
              <StatusBadgeExamples />
            </div>
          </div>
          <div className={styles.panelSurface}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onSurface}
            </p>
            <div className={styles.row}>
              <StatusBadgeExamples />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>
          {tr.dev.components.sections.disclosureSection}
        </h2>
        <div className={styles.contextGrid}>
          <div className={styles.panel}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onBackground}
            </p>
            <div className={styles.stack}>
              <DisclosureExamples />
            </div>
          </div>
          <div className={styles.panelSurface}>
            <p className={styles.contextLabel}>
              {tr.dev.components.contexts.onSurface}
            </p>
            <div className={styles.stack}>
              <DisclosureExamples />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
