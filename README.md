# trolyao_dashboard

## Installation

Install dependencies:

```bash
bun install
```

Environment variables:

Create a `.env` file in the root directory.

Add the following variables to the `.env` file:

 ```
 API_BASE_URL=your_api_url
 SESSION_PASSWORD=your_session_password
 NODE_TLS_REJECT_UNAUTHORIZED = '0' // add this line if proxy route not working
 NEXT_PUBLIC_FRONTEND_URL=your_frontend_url
 ```

Run the development server:
```bash
bun dev
```
