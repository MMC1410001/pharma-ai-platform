

export const emailTemplates = {
  welcome: (name: string) => `
    <h1>Welcome, ${name}!</h1>
    <p>We're excited to have you on board.</p>
  `,
  contactReply: (name: string, message: string) => `
    <h2>Hello ${name},</h2>
    <p>Thanks for your message:</p>
    <blockquote>${message}</blockquote>
  `,
};
