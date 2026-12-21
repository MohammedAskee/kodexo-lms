import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { env } from "./env";
import { emailOTP } from "better-auth/plugins";
import { resend } from "./resend";
import { admin } from "better-auth/plugins"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },

  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp }) {
        await resend.emails.send({
          from: "Kodexo LMS <onboarding@resend.dev>",
          to: [email],
          subject: `${otp} is your Kodexo LMS verification code`,
          text: [
            "Kodexo LMS Verification Code",
            "",
            "Use the verification code below to sign in to your Kodexo LMS account:",
            "",
            `${otp}`,
            "",
            "This code expires in 5 minutes. Do not share this code with anyone.",
            "If you didn't request this email, you can safely ignore it.",
          ].join("\n"),
          html: `<!DOCTYPE html>
                <html lang="en">
                <head>
                  <meta charset="UTF-8" />
                  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                  <title>Kodexo LMS Verification Code</title>
                </head>
                <body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
                  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
                    Your Kodexo LMS verification code is ${otp}. Valid for 5 minutes.
                  </div>
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
                    <tr>
                      <td align="center">
                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:12px;padding:32px;">
                          <tr>
                            <td style="font-size:18px;font-weight:700;color:#09090b;padding-bottom:16px;">
                              Kodexo LMS
                            </td>
                          </tr>
                          <tr>
                            <td style="font-size:15px;line-height:24px;color:#3f3f46;padding-bottom:24px;">
                              Use the verification code below to verify your email and sign in to your <strong>Kodexo LMS</strong> account. This code is valid for <strong>5 minutes</strong>.
                            </td>
                          </tr>
                          <tr>
                            <td align="center" style="padding-bottom:24px;">
                              <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;background-color:#f4f4f5;border:1px solid #d4d4d8;border-radius:8px;">
                                <tr>
                                  <td align="center" style="padding:18px 24px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:32px;font-weight:700;letter-spacing:8px;color:#09090b;user-select:all;-webkit-user-select:all;">
                                    ${otp}
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                          <tr>
                            <td style="font-size:13px;line-height:20px;color:#71717a;border-top:1px solid #e4e4e7;padding-top:16px;">
                              If you didn't request this code, you can safely ignore this email. Never share this verification code with anyone.
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </body>
                </html>`,
        });
      },
    }),
    admin(),
  ],
});