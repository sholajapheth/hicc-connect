# HICC Connect Authentication Setup

This document explains how to set up and use the Clerk authentication system in HICC Connect.

## Overview

The authentication system uses Clerk for user management and authentication, with role-based access control (RBAC) for different user types:
- **Members**: Basic authenticated users
- **Service Providers**: Users who provide services to the community
- **Admins**: System administrators with full access

## Setup Instructions

### 1. Clerk Account Setup

1. Go to [clerk.com](https://clerk.com) and create an account
2. Create a new application
3. Note your API keys from the Clerk dashboard

### 2. Environment Configuration

Update your `.env.local` file with your Clerk credentials:

```bash
# Clerk Authentication Configuration
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_secret_key_here

# Clerk Routing Configuration
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

# Webhook Configuration
CLERK_WEBHOOK_SExCRET=whsec_your_webhook_secret_here
```

### 3. Webhook Setup

1. In your Clerk dashboard, go to Webhooks
2. Create a new webhook endpoint: `https://yourdomain.com/api/webhooks/clerk`
3. Select the following events:
   - `user.created`
   - `user.updated`
4. Copy the webhook signing secret to your `.env.local`

## Features

### Authentication Pages
- **Sign In**: `/sign-in` - User authentication
- **Sign Up**: `/sign-up` - User registration
- **Profile**: `/profile` - User profile management

### Protected Routes
- **Dashboard**: `/dashboard` - User dashboard with role-based content
- **Admin Panel**: `/admin` - Administrative dashboard (admin only)

### Role-Based Access Control
- **Members**: Access to basic features and community content
- **Service Providers**: Access to service management tools
- **Admins**: Full system access and user management

## Usage

### Protecting Routes

Use the `(protected)` route group for authenticated-only pages:

```tsx
// src/app/(protected)/my-page/page.tsx
export default function MyPage() {
  // This page is automatically protected
  return <div>Protected content</div>;
}
```

### Role-Based Components

Use the `RoleGuard` component for conditional rendering:

```tsx
import { AdminOnly } from "@/components/auth/role-guard";

export default function MyComponent() {
  return (
    <div>
      <h1>Public Content</h1>
      <AdminOnly>
        <div>Admin-only content</div>
      </AdminOnly>
    </div>
  );
}
```

### Server-Side Role Checking

Use the `requireRole` function in server components:

```tsx
import { requireRole } from "@/lib/auth";

export default async function AdminPage() {
  const userRole = await requireRole(["admin"]);
  // This will redirect non-admin users
  
  return <div>Admin content</div>;
}
```

## File Structure

```
src/
├── app/
│   ├── (public)/
│   │   ├── sign-in/[[...index]]/page.tsx
│   │   └── sign-up/[[...index]]/page.tsx
│   └── (protected)/
│       ├── layout.tsx
│       ├── dashboard/page.tsx
│       ├── profile/page.tsx
│       └── (admin)/
│           ├── layout.tsx
│           └── admin/page.tsx
├── components/
│   └── auth/
│       ├── role-guard.tsx
│       └── sign-in-button.tsx
├── lib/
│   └── auth.ts
├── middleware.ts
└── config/
    └── navigation.ts
```

## Customization

### Styling
The authentication components use CSS variables that match your design system:
- `--primary`: Primary button colors
- `--foreground`: Text colors
- `--background`: Background colors
- `--muted`: Muted text and background colors

### Role Assignment
By default, new users are assigned the "member" role. To change this:
1. Modify the webhook handler in `src/app/api/webhooks/clerk/route.ts`
2. Use the Clerk API to update user metadata
3. Implement custom role assignment logic

## Security Features

- **Route Protection**: Middleware automatically protects all non-public routes
- **Role Verification**: Server-side role checking prevents unauthorized access
- **Webhook Verification**: Secure webhook handling with signature verification
- **Session Management**: Automatic session handling and renewal

## Troubleshooting

### Common Issues

1. **Authentication not working**: Check your Clerk API keys in `.env.local`
2. **Routes not protected**: Ensure middleware is properly configured
3. **Role-based access failing**: Verify user metadata contains the correct role
4. **Webhook errors**: Check webhook secret and endpoint configuration

### Debug Mode

Enable Clerk debug mode by adding to your `.env.local`:
```bash
NEXT_PUBLIC_CLERK_DEBUG=true
```

## Next Steps

1. **User Management**: Implement admin user management interface
2. **Role Management**: Add role assignment and editing capabilities
3. **Audit Logging**: Track user actions and role changes
4. **Advanced Permissions**: Implement granular permission system
5. **Multi-tenancy**: Support for multiple communities or organizations
