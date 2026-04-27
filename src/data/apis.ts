export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export type Param = {
  name: string;
  type: string;
  required?: boolean;
  description: string;
  example?: string;
};

export type Endpoint = {
  id: string;
  method: HttpMethod;
  path: string;
  fullUrl?: string;
  summary: string;
  description?: string;
  headers?: Param[];
  queryParams?: Param[];
  bodyExample?: string;
  responseExample?: string;
  notes?: string[];
};

export type ApiSection = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  baseUrl: string;
  authType: string;
  endpoints: Endpoint[];
};

export const apis: ApiSection[] = [
  {
    slug: "whatsapp",
    title: "WhatsApp API",
    tagline: "Send template messages over Meta WhatsApp Cloud",
    description:
      "Send approved WhatsApp template messages through the Meta Cloud API. Each business account uses its own access token and phone number ID.",
    baseUrl: "https://crmapi.digidonar.in",
    authType: "Bearer token (per account)",
    endpoints: [
      {
        id: "send-template",
        method: "POST",
        path: "/api/meta/{version}/{phone_number_id}/messages",
        fullUrl:
          "https://crmapi.digidonar.in/api/meta/v19.0/348209338382635/messages",
        summary: "Send a WhatsApp template message",
        description:
          "Sends an approved WhatsApp template (text, media, carousel, rich card or interactive) to a recipient. Access token and phone ID are unique per account.",
        headers: [
          { name: "Content-Type", type: "string", required: true, description: "Must be application/json", example: "application/json" },
          { name: "Authorization", type: "string", required: true, description: "Bearer access token issued for the account", example: "Bearer <access_token>" },
        ],
        bodyExample: `{
  "to": "RECEIVER",
  "recipient_type": "individual",
  "type": "template",
  "template": {
    "language": {
      "policy": "deterministic",
      "code": "en"
    },
    "name": "enquiry_status_update_v2",
    "components": [
      {
        "type": "body",
        "parameters": [
          { "type": "text", "text": "VARIABLE_TEXT" },
          { "type": "text", "text": "VARIABLE_TEXT" },
          { "type": "text", "text": "VARIABLE_TEXT" }
        ]
      }
    ]
  }
}`,
        responseExample: `{
  "messaging_product": "whatsapp",
  "contacts": [{ "input": "RECEIVER", "wa_id": "RECEIVER" }],
  "messages": [{ "id": "wamid.HBgL..." }]
}`,
        notes: [
          "Access token and phone ID are different for each account.",
          "Only approved templates can be sent.",
          "Supports text, media, carousel, rich card and interactive message types.",
        ],
      },
    ],
  },
  {
    slug: "rcs",
    title: "RCS API",
    tagline: "Rich Communication Services messaging",
    description:
      "Send RCS messages (text, media, carousel, rich card, interactive) using a single shared endpoint. Templates are open and do not require approval.",
    baseUrl: "https://crmapi.digidonar.in",
    authType: "Bearer token (per account)",
    endpoints: [
      {
        id: "send-rcs",
        method: "POST",
        path: "/api/v1/messages",
        fullUrl: "https://crmapi.digidonar.in/api/v1/messages",
        summary: "Send an RCS message",
        description:
          "Sends an RCS message to a recipient. The endpoint is the same for all accounts; only the access token differs.",
        headers: [
          { name: "Content-Type", type: "string", required: true, description: "Must be application/json", example: "application/json" },
          { name: "Authorization", type: "string", required: true, description: "Bearer access token", example: "Bearer <access_token>" },
        ],
        bodyExample: `{
  "to": "RECEIVER",
  "type": "text",
  "text": {
    "body": "MESSAGE BODY"
  }
}`,
        responseExample: `{
  "status": "queued",
  "message_id": "rcs_8a72bd10..."
}`,
        notes: [
          "Access token differs per account; endpoint is shared.",
          "Templates are open — no approval required.",
          "Supports text, media, carousel, rich card and interactive types.",
        ],
      },
    ],
  },
  {
    slug: "sms",
    title: "SMS API",
    tagline: "Transactional and promotional SMS",
    description:
      "Send SMS messages over a simple HTTP GET endpoint. Pass campaign, route, sender ID and DLT identifiers as query parameters.",
    baseUrl: "https://sms.digidonar.com",
    authType: "API key (query parameter)",
    endpoints: [
      {
        id: "send-sms",
        method: "GET",
        path: "/app/smsapi/index.php",
        fullUrl: "https://sms.digidonar.com/app/smsapi/index.php",
        summary: "Send an SMS",
        description: "Submits an SMS to the gateway. All parameters are passed as query string values.",
        queryParams: [
          { name: "key", type: "string", required: true, description: "API key for the account", example: "35CF902E7A3449" },
          { name: "campaign", type: "string", required: true, description: "Campaign ID", example: "7306" },
          { name: "routeid", type: "string", required: true, description: "Route ID", example: "101753" },
          { name: "type", type: "string", required: true, description: "Message type", example: "text" },
          { name: "contacts", type: "string", required: true, description: "Recipient mobile number", example: "9580296071" },
          { name: "senderid", type: "string", required: true, description: "DLT-approved sender ID", example: "DGDONR" },
          { name: "msg", type: "string", required: true, description: "URL-encoded message body", example: "Hi%2C%20reminder..." },
          { name: "template_id", type: "string", required: true, description: "DLT template ID", example: "1107177442467613816" },
          { name: "pe_id", type: "string", required: true, description: "DLT principal entity ID", example: "1701158074325647715" },
        ],
        responseExample: `{
  "status": "success",
  "message_id": "sms_4f29b1..."
}`,
        notes: [
          "All parameters must be URL-encoded.",
          "Use a DLT-approved template_id and matching sender ID.",
        ],
      },
    ],
  },
  {
    slug: "ivr",
    title: "IVR Panel API",
    tagline: "Click-to-call voice campaigns",
    description:
      "Trigger click-to-call sessions between two parties through the IVR panel. Generate the basic auth token from the panel.",
    baseUrl: "https://indiavoice.rpdigitalphone.com",
    authType: "Basic auth (panel-generated token)",
    endpoints: [
      {
        id: "click-to-call",
        method: "GET",
        path: "/api_v3/click_to_call_v2",
        fullUrl: "https://indiavoice.rpdigitalphone.com/api_v3/click_to_call_v2",
        summary: "Initiate click-to-call",
        description: "Connects calling party A with calling party B via the IVR DID.",
        headers: [
          { name: "Accept", type: "string", required: true, description: "Response content type", example: "application/json" },
          {
            name: "Authorization",
            type: "string",
            required: true,
            description: "Basic auth token generated from the panel",
            example:
              "Basic YWRhYmZmLTQ4MTBkZC1hNDJkNWUtNTU4YTU2LWE3MTFiNDozMDZhMWMtMTJiZjliLTE3OWYzNS05OTVjNWItMDM4Y2Ri",
          },
        ],
        queryParams: [
          { name: "calling_party_a", type: "string", required: true, description: "First party number (agent)", example: "9580296071" },
          { name: "calling_party_b", type: "string", required: true, description: "Second party number (customer)", example: "9214122123" },
          { name: "deskphone", type: "string", required: true, description: "Desk phone number", example: "917316521682" },
          { name: "call_from_did", type: "string", required: true, description: "Whether to call from DID", example: "1" },
          { name: "waittime", type: "string", required: true, description: "Wait time in seconds", example: "30" },
          { name: "CallLimit", type: "string", required: true, description: "Call limit", example: "6516839" },
          { name: "uid", type: "string", required: true, description: "Unique account identifier", example: "3641" },
        ],
        responseExample: `{
  "status": "ok",
  "call_id": "ivr_82a12c..."
}`,
        notes: ["Generate the Authorization token from the IVR panel before calling this endpoint."],
      },
    ],
  },
  {
    slug: "email",
    title: "Email API",
    tagline: "Transactional email via Netcore",
    description: "Send transactional HTML emails through the Netcore Cloud Email API.",
    baseUrl: "https://emailapi.netcorecloud.net",
    authType: "Bearer token",
    endpoints: [
      {
        id: "send-email",
        method: "POST",
        path: "/v6/mail/send",
        fullUrl: "https://emailapi.netcorecloud.net/v6/mail/send",
        summary: "Send a transactional email",
        description: "Sends an HTML email to one or more recipients with personalization support.",
        headers: [
          { name: "Content-Type", type: "string", required: true, description: "Must be application/json", example: "application/json" },
          { name: "Authorization", type: "string", required: true, description: "Bearer API token", example: "Bearer <api_token>" },
        ],
        bodyExample: `{
  "from": {
    "email": "sales@skyomcity.in",
    "name": "Flight confirmation"
  },
  "subject": "Your Barcelona flight e-ticket : BCN2118050657714",
  "content": [
    {
      "type": "html",
      "value": "Hello Lionel, Your flight for Barcelona is confirmed."
    }
  ],
  "personalizations": [
    {
      "to": [
        {
          "email": "helpdesk.digidonar@gmail.com",
          "name": "Lionel Messi"
        }
      ]
    }
  ]
}`,
        responseExample: `{
  "data": {
    "message": "Email accepted for delivery",
    "id": "ml_9ad12..."
  }
}`,
        notes: ["Use HTML content type for rich emails.", "Personalizations array supports multiple recipients."],
      },
    ],
  },
];

export const errorCodes = [
  { code: 200, label: "OK", description: "Request succeeded.", tone: "success" as const },
  { code: 201, label: "Created", description: "Resource was created (message accepted).", tone: "success" as const },
  { code: 400, label: "Bad Request", description: "Malformed payload or missing required parameters.", tone: "warning" as const },
  { code: 401, label: "Unauthorized", description: "Invalid or missing access token.", tone: "destructive" as const },
  { code: 403, label: "Forbidden", description: "Token does not have access to this resource.", tone: "destructive" as const },
  { code: 404, label: "Not Found", description: "Endpoint or resource not found.", tone: "warning" as const },
  { code: 429, label: "Too Many Requests", description: "Rate limit exceeded — retry after a short delay.", tone: "warning" as const },
  { code: 500, label: "Server Error", description: "Unexpected error on the gateway. Retry with exponential backoff.", tone: "destructive" as const },
];
