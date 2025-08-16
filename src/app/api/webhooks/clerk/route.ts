import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  // Explicitly check for webhook secret
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("CLERK_WEBHOOK_SECRET is not configured");
    return new Response("Webhook secret not configured", { status: 500 });
  }

  // Get the headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Error occurred -- no svix headers", {
      status: 400,
    });
  }

  // Get the body
  const payload = await req.json();
  const body = JSON.stringify(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(webhookSecret);

  let evt: WebhookEvent;

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Error verifying webhook:", err);
    return new Response("Error occurred", {
      status: 400,
    });
  }

  // Get the ID and type
  const { id } = evt.data;
  const eventType = evt.type;

  // Reduce logging in production
  if (process.env.NODE_ENV !== "production") {
    console.log(`Webhook with ID of ${id} and type of ${eventType}`);
    console.log("Webhook body:", body);
  } else {
    console.log(`Webhook processed: ${eventType} for user ${id}`);
  }

  // Handle the webhook
  if (eventType === "user.created") {
    // Set default role for new users
    const { id: userId } = evt.data;

    try {
      const clerk = await clerkClient();
      await clerk.users.updateUser(userId, {
        publicMetadata: { role: "member" },
      });
      console.log(`New user created and role assigned: ${userId}`);
    } catch (error) {
      console.error("Error assigning role to user:", error);
      // Return non-2xx status to enable retries
      return new Response("Failed to assign user role", { status: 500 });
    }
  }

  if (eventType === "user.updated") {
    const { id: userId } = evt.data;
    if (process.env.NODE_ENV !== "production") {
      console.log(`User updated: ${userId}`);
    }
    // Handle user updates if needed
  }

  return NextResponse.json({ success: true });
}
