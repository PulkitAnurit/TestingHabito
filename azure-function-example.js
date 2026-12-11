// Azure Function Example: send-contact-email
// Updated to use Resend API (as configured in .env.local)
const { App } = require('@azure/functions');
const Resend = require('@resend/resend');

// Initialize Resend client
const resendClient = new Resend(process.env.RESEND_API_KEY);

app.http('sendContactEmail', {
  methods: ['POST'],
  authLevel: 'function',
  handler: async (request, context) => {
    try {
      const body = await request.json();
      const { to, from, replyTo, subject, name, email, interest, message } = body;

      if (!to || !from || !message) {
        return {
          status: 400,
          jsonBody: { error: 'Missing required fields: to, from, message' },
        };
      }

      // Prepare email content
      const html = `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${name || '—'}</p>
        <p><strong>Email:</strong> ${email || from}</p>
        <p><strong>Interest:</strong> ${interest || '—'}</p>
        <p><strong>Message:</strong></p>
        <p>${(message || '').replace(/\n/g, '<br />')}</p>
      `;

      // Send email using Resend
      await resendClient.send({
        to,
        from: `\"Anurit Innovation Contact\" <${process.env.FROM_EMAIL || 'noreply@anuritinnovation.com'}`,
        subject: subject,
        html: html,
      });

      return {
        status: 200,
        jsonBody: { success: true, message: 'Email sent successfully' },
      };
    } catch (error) {
      console.error('Error sending email:', error);
      return {
        status: 500,
        jsonBody: { error: 'Failed to send email', details: error.message },
      };
    }
  },
});
