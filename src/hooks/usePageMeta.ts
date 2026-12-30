import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://arbalit-dv.example.com').replace(/\/+$/, '')

function setMeta(attribute: string, key: string, value: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

function setLink(rel: string, key: string, value: string) {
  let element = document.head.querySelector(`link[rel="${rel}"][href="${key}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', value)
}

interface PageMetaOptions {
  title: string
  description: string
  type?: 'website' | 'article'
  noindex?: boolean
}

export function usePageMeta({ title, description, type = 'website', noindex = false }: PageMetaOptions) {
  const location = useLocation()
  const path = location.pathname
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`

  useEffect(() => {
    document.title = `${title} — ${SITE_SITE_NAME}`
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', `${title} — Арбалит ДВ`)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', canonical)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', `${title} — Арбалит ДВ`)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    setLink('canonical', canonical, canonical)
    document.documentElement.setAttribute('data-page', path)
  }, [title, description, type, noindex, canonical])
}

const SITE_SITE_NAME = 'Арбалит ДВ'