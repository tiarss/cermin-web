# OAuth Production Flow

Production domains:

```env
FRONTEND_AUTH_SUCCESS_URL=https://cermin.tiarlab.com/dashboard
AUTH_COOKIE_DOMAIN=.tiarlab.com
GOOGLE_REDIRECT_URL=https://cermin-api.tiarlab.com/api/v1/auth/google/callback
APPLE_REDIRECT_URL=https://cermin-api.tiarlab.com/api/v1/auth/apple/callback
```

## Google

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant FE as Frontend<br/>cermin.tiarlab.com
    participant BE as Backend API<br/>cermin-api.tiarlab.com
    participant Google as Google OAuth

    User->>FE: Click "Continue with Google"
    FE->>BE: GET https://cermin-api.tiarlab.com/api/v1/auth/google
    BE->>BE: Generate state, nonce, PKCE verifier
    BE-->>User: Set-Cookie oauth_google_attempt<br/>Domain=.tiarlab.com
    BE-->>User: 307 Redirect to Google

    User->>Google: Login / consent
    Google-->>BE: GET https://cermin-api.tiarlab.com/api/v1/auth/google/callback?code=...&state=...

    BE->>BE: Validate oauth_google_attempt cookie
    BE->>BE: Validate state
    BE->>Google: POST https://oauth2.googleapis.com/token<br/>code + code_verifier
    Google-->>BE: id_token
    BE->>BE: Validate id_token signature, iss, aud, exp, nonce
    BE->>BE: Find or create user
    BE-->>User: Set-Cookie auth_token<br/>Domain=.tiarlab.com
    BE-->>User: 307 Redirect to https://cermin.tiarlab.com/dashboard

    User->>FE: GET https://cermin.tiarlab.com/dashboard
    FE->>BE: GET https://cermin-api.tiarlab.com/api/v1/journals<br/>credentials: include
    BE->>BE: Read auth_token cookie
    BE-->>FE: Protected data
```

## Apple

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant FE as Frontend<br/>cermin.tiarlab.com
    participant BE as Backend API<br/>cermin-api.tiarlab.com
    participant Apple as Apple ID

    User->>FE: Click "Continue with Apple"
    FE->>BE: GET https://cermin-api.tiarlab.com/api/v1/auth/apple
    BE->>BE: Generate state + nonce
    BE-->>User: Set-Cookie oauth_apple_attempt<br/>Domain=.tiarlab.com
    BE-->>User: 307 Redirect to Apple

    User->>Apple: Login / consent
    Apple-->>BE: POST https://cermin-api.tiarlab.com/api/v1/auth/apple/callback<br/>code, state, user

    BE->>BE: Validate oauth_apple_attempt cookie
    BE->>BE: Validate state
    BE->>Apple: POST https://appleid.apple.com/auth/token<br/>code + client_secret
    Apple-->>BE: id_token
    BE->>BE: Validate id_token signature, iss, aud, exp, nonce
    BE->>BE: Find or create user
    BE-->>User: Set-Cookie auth_token<br/>Domain=.tiarlab.com
    BE-->>User: 307 Redirect to https://cermin.tiarlab.com/dashboard

    User->>FE: GET https://cermin.tiarlab.com/dashboard
    FE->>BE: GET https://cermin-api.tiarlab.com/api/v1/journals<br/>credentials: include
    BE->>BE: Read auth_token cookie
    BE-->>FE: Protected data
```

## Routes

```txt
Frontend starts:
GET https://cermin-api.tiarlab.com/api/v1/auth/google
GET https://cermin-api.tiarlab.com/api/v1/auth/apple

Provider callbacks:
GET  https://cermin-api.tiarlab.com/api/v1/auth/google/callback
POST https://cermin-api.tiarlab.com/api/v1/auth/apple/callback

Frontend success redirect:
GET https://cermin.tiarlab.com/dashboard

Protected API example:
GET https://cermin-api.tiarlab.com/api/v1/journals
```

Frontend protected API calls should include cookies:

```ts
await fetch("https://cermin-api.tiarlab.com/api/v1/journals", {
  credentials: "include",
});
```
