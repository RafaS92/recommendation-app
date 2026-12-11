# Recommendation app

Create reusable invitation links, collect recommendations, and approve them from an email. The personal website can fetch approved recommendations from a public JSON API. DynamoDB fits the app's lookup and listing needs with one managed table.

## Frontend phase

### 1. Invitation and submission

- Build a responsive React and TypeScript form with a warm ivory palette, teal accents, and a prominent writing area. Show the owner's greeting and a confirmation after submission.
- Require a display name, relationship, recommendation, and explicit permission to publish. Make title, organization, and avatar optional.
- Offer initials, pixel portraits, and a photo crop preview. Convert photos to a 64 × 64 pixel thumbnail locally and submit only the derived image.
- **Done when** the form works with sample data on a phone and covers validation, successful submission, and missing, expired, revoked, and full links.

### 2. Dashboard and review preview

- Create reusable links with an internal label and an optional personalized greeting. Default to 30 days and 25 submissions and make both configurable. Show the share URL at creation, then show usage and allow revocation in the list.
- Provide a mock inbox and deep link for reviewing each saved recommendation. Approve or withdraw from the review screen and preview what a portfolio site will display.
- Keep sample data in a browser-only adapter behind the same typed interface that will talk to AWS. Use local preview data to exercise the flow across tabs.
- **Done when** two people can submit through the same demo link, the review opens the correct entry, and approval and withdrawal update the public preview. Review the frontend before starting the backend.

## Backend phase

### 3. AWS hosting, admin authentication, and submissions

- Deploy private S3 with CloudFront, API Gateway HTTP API, Lambda, DynamoDB, and a single Cognito owner account with AWS CDK in `us-east-1`. Use the included CloudFront hostname initially.
- Store hashes of random invite tokens. Validate expiration, revocation, capacity, form values, and thumbnail bytes on the server. Save each submission with `approved: false` and increment the invitation counter in one DynamoDB transaction. Use an idempotency key so a retry counts once.
- Use Cognito authorization code flow with PKCE. Register a fragment-free callback and restore the intended review page after sign-in. [Cognito authorization endpoint](https://docs.aws.amazon.com/cognito/latest/developerguide/authorization-endpoint.html)
- **Done when** a real invitation can accept multiple submissions, unauthorized requests cannot access the owner dashboard, and concurrent submissions and retries respect the invitation limit.

### 4. Email and public feed

- Trigger an owner-only review email from the saved submission through DynamoDB Streams, Lambda, and SES. Verify the sender and owner inbox in the same region. Retry transient failures and surface unsent notifications in the dashboard. [SES sandbox rules](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html)
- The email includes the recommendation and an **Approve recommendation** button that opens the review page. An authenticated confirmation sets `approved: true`. Support withdrawing approval in the dashboard.
- Publish `GET /api/v1/recommendations` as a paginated, newest-first feed. Include display name, relationship, title, organization, recommendation, avatar, and publication date. Enable browser fetches from other websites. Update the public entry and approval flag in a transaction, use strongly consistent reads, and serve custom avatars only while their entries are approved. Disable CDN caching on these routes. [DynamoDB consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html) · [CloudFront cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html)
- **Done when** the verified inbox receives a real email, opening it alone leaves the submission pending, and a second website origin can fetch only approved recommendations. Confirm the quote and custom avatar are no longer served after withdrawal.

### 5. Launch

- Wire a small integration example to the approved feed. Test the live flow from invitation through withdrawal using a test entry, then remove the test entry from public display.
- Enable a zero-spend AWS Budget alert and review the first full month's usage. At 10,000 API calls and 50 approval emails, those two charges are about US$0.02 at published rates before credits. Hosting storage, requests, and logs have separate pricing. [Budget alerts](https://docs.aws.amazon.com/cost-management/latest/userguide/budget-templates.html) · [API Gateway pricing](https://aws.amazon.com/api-gateway/pricing/) · [SES pricing](https://aws.amazon.com/ses/pricing/)

## Frontend preview

Install with `npm install` and run `npm run dev`. The landing page opens the demo invitation, dashboard, and public preview. Use sample information in this preview. Changes are stored in that browser and carry across tabs on the same origin.
