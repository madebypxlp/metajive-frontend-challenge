import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import TextImageBlock from './text_image'
import { textImageContent } from '@/data/page_content'

describe('TextImageBlock', () => {
  it('renders the block heading', () => {
    render(<TextImageBlock {...textImageContent} />)
    expect(screen.getByRole('heading', { name: /book the freezer/i })).toBeInTheDocument()
  })

  it('renders both CTA links with correct hrefs', () => {
    render(<TextImageBlock {...textImageContent} />)

    const emailLink = screen.getByText('Send Us an Email')
    expect(emailLink).toBeInTheDocument()
    expect(emailLink.closest('a')).toHaveAttribute('href', 'mailto:info@thefreezer.com')

    const phoneLink = screen.getByText('(123) 456-7890')
    expect(phoneLink).toBeInTheDocument()
    expect(phoneLink.closest('a')).toHaveAttribute('href', 'tel:+11234567890')
  })

  it('renders the lead and description text', () => {
    render(<TextImageBlock {...textImageContent} />)
    expect(screen.getByText(textImageContent.lead)).toBeInTheDocument()
    expect(screen.getByText(textImageContent.description)).toBeInTheDocument()
  })
})
