import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://arbalit-dv.example.com').replace(/\/+$/, '')
const DEFAULT_IMAGE = `${SITE_URL}/favicon.svg`

function setMeta(attribute: string, key: string, value: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

function setLink(rel: string, value: string) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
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
    document.title = `${title} — Арбалит ДВ`
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', `${title} — Арбалит ДВ`)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', DEFAULT_IMAGE)
    setMeta('property', 'og:locale', 'ru_RU')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', `${title} — Арбалит ДВ`)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', DEFAULT_IMAGE)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    setLink('canonical', canonical)
    setLink('image_src', DEFAULT_IMAGE)
    document.documentElement.setAttribute('data-page', path)
  }, [title, description, type, noindex, canonical])
}
