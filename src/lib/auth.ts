import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { after } from "next/server";
import { profileName, profilePhone, profilePhoto } from "@/lib/profile-fields";
import { sendPasswordResetEmail } from "@/lib/resend";
import { sql } from "@/lib/sql";

function trustedAccountOrigins(request?: Request): string[] {
  if (
    request?.method !== "POST" ||
    request.headers.get("sec-fetch-site") !== "same-origin"
  ) {
    return [];
  }

  const { pathname, host } = new URL(request.url);
  if (
    pathname !== "/api/auth/update-user" &&
    pathname !== "/api/auth/change-password"
  ) {
    return [];
  }

  const origin = URL.parse(request.headers.get("origin") ?? "");
  if (
    !origin ||
    (origin.protocol !== "https:" && origin.protocol !== "http:")
  ) {
    return [];
  }

  // The URL seen by Next may use the container host behind a reverse proxy.
  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",", 1)[0]
    ?.trim();
  const requestHost = request.headers.get("host") ?? host;
  return origin.host === requestHost || origin.host === forwardedHost
    ? [origin.origin]
    : [];
}

export const auth = betterAuth({
  database: sql,
  trustedOrigins: trustedAccountOrigins,
  emailAndPassword: {
    enabled: true,
    // Accounts are created only by administrators, from /users.
    disableSignUp: true,
    resetPasswordTokenExpiresIn: 30 * 60,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword({ user, url }) {
      const link = new URL(url);
      link.searchParams.set("callbackURL", "/reset-password");

      return sendPasswordResetEmail(user.email, link.href);
    },
  },
  verification: { storeIdentifier: "hashed" },
  user: {
    additionalFields: {
      phone: {
        type: "string",
        required: false,
        validator: { input: profilePhone },
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/update-user") return;

      const name = profileName.optional().safeParse(ctx.body?.name);
      const image = profilePhoto.nullish().safeParse(ctx.body?.image);
      const issue = name.error?.issues[0] ?? image.error?.issues[0];

      if (issue) {
        throw new APIError("BAD_REQUEST", { message: issue.message });
      }

      return {
        context: {
          body: { ...ctx.body, name: name.data, image: image.data },
        },
      };
    }),
  },
  advanced: {
    backgroundTasks: { handler: (task) => after(task) },
    database: {
      generateId: () => crypto.randomUUID(),
    },
  },
  plugins: [admin(), nextCookies()],
});
