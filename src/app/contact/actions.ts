"use server";

export async function submitContactForm(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const company = formData.get("company");
  const phone = formData.get("phone");
  const source = formData.get("source");
  const message = formData.get("message");

  // In a real production environment, you would use Resend or another mail provider:
  // await resend.emails.send({
  //   from: 'Daurix Contact <onboarding@resend.dev>',
  //   to: 'info@daurixsolutions.com',
  //   subject: `New Project Inquiry from ${name}`,
  //   text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nPhone: ${phone}\nSource: ${source}\nMessage: ${message}`,
  // });

  console.log("Form submission received:", { name, email, company, phone, source, message });

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return { success: true, message: "Thank you for your message! Our team will get back to you within 24 hours." };
}
