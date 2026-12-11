import nodemailer from 'nodemailer'
import type { PayloadEmailAdapter } from 'payload'

const host = process.env.SMTP_HOST
const from = process.env.SMTP_FROM
const secure = process.env.SMTP_SECURE === 'true'
const user = process.env.SMTP_USER
const pass = process.env.SMTP_PASSWORD

export const smtpConfigured = Boolean(host && from && ((!user && !pass) || (user && pass)))
const transport = smtpConfigured ? nodemailer.createTransport({
  host,
  port: Number(process.env.SMTP_PORT || (secure ? 465 : 587)),
  secure,
  requireTLS: host !== 'localhost' && host !== '127.0.0.1' && !secure,
  auth: user && pass ? { user, pass } : undefined,
  connectionTimeout: 5_000,
  greetingTimeout: 7_000,
  socketTimeout: 10_000,
  disableFileAccess: true,
  disableUrlAccess: true,
}) : undefined

export const smtpAdapter: PayloadEmailAdapter = () => ({
  name: 'goliat-smtp',
  defaultFromAddress: from || '',
  defaultFromName: 'Goliat Advice',
  async sendEmail(message) {
    if (!transport || !from) throw new Error('SMTP is not configured.')
    return transport.sendMail({ from, ...message })
  },
})
