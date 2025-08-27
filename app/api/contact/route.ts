import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const resend = new Resend(process.env.RESEND_API_KEY)

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  honeypot: z.string().max(0, 'Invalid submission'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the request body
    const validatedData = contactSchema.parse(body)
    
    // Check honeypot field
    if (validatedData.honeypot) {
      return NextResponse.json(
        { error: 'Invalid submission' },
        { status: 400 }
      )
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'AJC Bespoke Carpentry <noreply@ajcbespokecarpentry.com>',
      to: ['info@ajcbespokecarpentry.com'], // Replace with actual email
      subject: `New Contact Form Submission - ${validatedData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8B5A3C;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          ${validatedData.phone ? `<p><strong>Phone:</strong> ${validatedData.phone}</p>` : ''}
          ${validatedData.service ? `<p><strong>Service:</strong> ${validatedData.service}</p>` : ''}
          <p><strong>Message:</strong></p>
          <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${validatedData.message}</p>
          <hr style="margin: 20px 0;">
          <p style="color: #666; font-size: 12px;">
            This email was sent from the AJC Bespoke Carpentry contact form.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    // Send confirmation email to customer
    await resend.emails.send({
      from: 'AJC Bespoke Carpentry <noreply@ajcbespokecarpentry.com>',
      to: [validatedData.email],
      subject: 'Thank you for contacting AJC Bespoke Carpentry',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8B5A3C;">Thank you for your message!</h2>
          <p>Dear ${validatedData.name},</p>
          <p>Thank you for contacting AJC Bespoke Carpentry. We have received your message and will get back to you within 24-48 hours.</p>
          <p><strong>Your message:</strong></p>
          <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${validatedData.message}</p>
          <p>In the meantime, if you have any urgent questions, please don't hesitate to call us directly.</p>
          <p>Best regards,<br>The AJC Bespoke Carpentry Team</p>
          <hr style="margin: 20px 0;">
          <p style="color: #666; font-size: 12px;">
            This is an automated confirmation email. Please do not reply to this message.
          </p>
        </div>
      `,
    })

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
