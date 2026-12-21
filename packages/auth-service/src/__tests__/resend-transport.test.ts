import { afterEach, describe, expect, it, vi } from 'vitest'
import { EmailSender } from '../email/sender.js'

describe('Resend HTTPS transport', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('sends OTP email through the Resend API', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: 'resend-email-123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const sender = new EmailSender({
      provider: 'resend',
      resendApiKey: 'test-api-key',
      from: 'noreply@pds.example',
      fromName: 'ePDS',
    })

    await sender.sendOtpCode({
      to: 'user@example.com',
      code: '12345678',
      clientAppName: 'ePDS',
      pdsName: 'ePDS',
      pdsDomain: 'pds.example',
      isNewUser: false,
    })

    expect(fetchMock).toHaveBeenCalledOnce()
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('https://api.resend.com/emails')
    expect(init.method).toBe('POST')
    expect(init.headers).toEqual({
      Authorization: 'Bearer test-api-key',
      'Content-Type': 'application/json',
    })
    expect(JSON.parse(String(init.body))).toMatchObject({
      from: '"ePDS" <noreply@pds.example>',
      to: 'user@example.com',
      subject: expect.any(String),
    })
  })
})
