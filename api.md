# Documents

Types:

- <code><a href="./src/resources/documents/documents.ts">Allowance</a></code>
- <code><a href="./src/resources/documents/documents.ts">Charge</a></code>
- <code><a href="./src/resources/documents/documents.ts">CurrencyCode</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentAttachmentCreate</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentCreate</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentDirection</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentLifecycle</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentResponse</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentTimeline</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentType</a></code>
- <code><a href="./src/resources/documents/documents.ts">PaymentDetailCreate</a></code>
- <code><a href="./src/resources/documents/documents.ts">UnitOfMeasureCode</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentDeleteResponse</a></code>
- <code><a href="./src/resources/documents/documents.ts">DocumentCreateFromPdfResponse</a></code>

Methods:

- <code title="post /api/documents/">client.documents.<a href="./src/resources/documents/documents.ts">create</a>({ ...params }) -> DocumentResponse</code>
- <code title="get /api/documents/{document_id}">client.documents.<a href="./src/resources/documents/documents.ts">retrieve</a>(documentID) -> DocumentResponse</code>
- <code title="delete /api/documents/{document_id}">client.documents.<a href="./src/resources/documents/documents.ts">delete</a>(documentID) -> DocumentDeleteResponse</code>
- <code title="post /api/documents/pdf">client.documents.<a href="./src/resources/documents/documents.ts">createFromPdf</a>({ ...params }) -> DocumentCreateFromPdfResponse</code>
- <code title="get /api/documents/{document_id}/timeline">client.documents.<a href="./src/resources/documents/documents.ts">retrieveTimeline</a>(documentID) -> DocumentTimeline</code>
- <code title="get /api/documents/{document_id}/lifecycle">client.documents.<a href="./src/resources/documents/documents.ts">retrieveLifecycle</a>(documentID) -> DocumentLifecycle</code>
- <code title="post /api/documents/{document_id}/send">client.documents.<a href="./src/resources/documents/documents.ts">send</a>(documentID, { ...params }) -> DocumentResponse</code>
- <code title="post /api/documents/{document_id}/validate">client.documents.<a href="./src/resources/documents/documents.ts">validate</a>(documentID) -> UblDocumentValidation</code>

## Attachments

Types:

- <code><a href="./src/resources/documents/attachments.ts">DocumentAttachment</a></code>
- <code><a href="./src/resources/documents/attachments.ts">AttachmentListResponse</a></code>
- <code><a href="./src/resources/documents/attachments.ts">AttachmentDeleteResponse</a></code>

Methods:

- <code title="get /api/documents/{document_id}/attachments/{attachment_id}">client.documents.attachments.<a href="./src/resources/documents/attachments.ts">retrieve</a>(attachmentID, { ...params }) -> DocumentAttachment</code>
- <code title="get /api/documents/{document_id}/attachments">client.documents.attachments.<a href="./src/resources/documents/attachments.ts">list</a>(documentID) -> AttachmentListResponse</code>
- <code title="delete /api/documents/{document_id}/attachments/{attachment_id}">client.documents.attachments.<a href="./src/resources/documents/attachments.ts">delete</a>(attachmentID, { ...params }) -> AttachmentDeleteResponse</code>
- <code title="post /api/documents/{document_id}/attachments">client.documents.attachments.<a href="./src/resources/documents/attachments.ts">add</a>(documentID, { ...params }) -> DocumentAttachment</code>

## Ubl

Types:

- <code><a href="./src/resources/documents/ubl.ts">UblGetResponse</a></code>

Methods:

- <code title="post /api/documents/ubl">client.documents.ubl.<a href="./src/resources/documents/ubl.ts">createFromUbl</a>({ ...params }) -> DocumentResponse</code>
- <code title="get /api/documents/{document_id}/ubl">client.documents.ubl.<a href="./src/resources/documents/ubl.ts">get</a>(documentID) -> UblGetResponse</code>

# Inbox

Types:

- <code><a href="./src/resources/inbox.ts">DocumentState</a></code>
- <code><a href="./src/resources/inbox.ts">PaginatedDocumentResponse</a></code>

Methods:

- <code title="get /api/inbox/">client.inbox.<a href="./src/resources/inbox.ts">list</a>({ ...params }) -> DocumentResponsesDocumentsNumberPage</code>
- <code title="get /api/inbox/credit-notes">client.inbox.<a href="./src/resources/inbox.ts">listCreditNotes</a>({ ...params }) -> DocumentResponsesDocumentsNumberPage</code>
- <code title="get /api/inbox/invoices">client.inbox.<a href="./src/resources/inbox.ts">listInvoices</a>({ ...params }) -> DocumentResponsesDocumentsNumberPage</code>

# Outbox

Methods:

- <code title="get /api/outbox/drafts">client.outbox.<a href="./src/resources/outbox.ts">listDraftDocuments</a>({ ...params }) -> DocumentResponsesDocumentsNumberPage</code>
- <code title="get /api/outbox/">client.outbox.<a href="./src/resources/outbox.ts">listReceivedDocuments</a>({ ...params }) -> DocumentResponsesDocumentsNumberPage</code>

# Drafts

Methods:

- <code title="get /api/drafts/">client.drafts.<a href="./src/resources/drafts.ts">list</a>({ ...params }) -> DocumentResponsesDocumentsNumberPage</code>

# Validate

Types:

- <code><a href="./src/resources/validate.ts">UblDocumentValidation</a></code>
- <code><a href="./src/resources/validate.ts">ValidateValidatePeppolIDResponse</a></code>

Methods:

- <code title="post /api/validate/json">client.validate.<a href="./src/resources/validate.ts">validateJson</a>({ ...params }) -> UblDocumentValidation</code>
- <code title="get /api/validate/peppol-id">client.validate.<a href="./src/resources/validate.ts">validatePeppolID</a>({ ...params }) -> ValidateValidatePeppolIDResponse</code>
- <code title="post /api/validate/ubl">client.validate.<a href="./src/resources/validate.ts">validateUbl</a>({ ...params }) -> UblDocumentValidation</code>

# Lookup

Types:

- <code><a href="./src/resources/lookup.ts">Certificate</a></code>
- <code><a href="./src/resources/lookup.ts">LookupErrorCode</a></code>
- <code><a href="./src/resources/lookup.ts">LookupRetrieveResponse</a></code>
- <code><a href="./src/resources/lookup.ts">LookupRetrieveParticipantsResponse</a></code>

Methods:

- <code title="get /api/lookup">client.lookup.<a href="./src/resources/lookup.ts">retrieve</a>({ ...params }) -> LookupRetrieveResponse</code>
- <code title="get /api/lookup/participants">client.lookup.<a href="./src/resources/lookup.ts">retrieveParticipants</a>({ ...params }) -> LookupRetrieveParticipantsResponse</code>

# Me

Types:

- <code><a href="./src/resources/me.ts">MeRetrieveResponse</a></code>

Methods:

- <code title="get /api/me/">client.me.<a href="./src/resources/me.ts">retrieve</a>() -> MeRetrieveResponse</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks.ts">WebhookResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookListResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookDeleteResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookRetrieveHistoryResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookTestResponse</a></code>

Methods:

- <code title="post /api/webhooks/">client.webhooks.<a href="./src/resources/webhooks.ts">create</a>({ ...params }) -> WebhookResponse</code>
- <code title="get /api/webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks.ts">retrieve</a>(webhookID) -> WebhookResponse</code>
- <code title="put /api/webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks.ts">update</a>(webhookID, { ...params }) -> WebhookResponse</code>
- <code title="get /api/webhooks/">client.webhooks.<a href="./src/resources/webhooks.ts">list</a>() -> WebhookListResponse</code>
- <code title="delete /api/webhooks/{webhook_id}">client.webhooks.<a href="./src/resources/webhooks.ts">delete</a>(webhookID) -> WebhookDeleteResponse</code>
- <code title="get /api/webhooks/{webhook_id}/history">client.webhooks.<a href="./src/resources/webhooks.ts">retrieveHistory</a>(webhookID) -> WebhookRetrieveHistoryResponse</code>
- <code title="post /api/webhooks/{webhook_id}/test">client.webhooks.<a href="./src/resources/webhooks.ts">test</a>(webhookID, { ...params }) -> WebhookTestResponse</code>

# Mailbox

Types:

- <code><a href="./src/resources/mailbox.ts">InboundEmailResponse</a></code>

Methods:

- <code title="get /api/mailbox/{inbound_email_id}">client.mailbox.<a href="./src/resources/mailbox.ts">retrieve</a>(inboundEmailID) -> InboundEmailResponse</code>
- <code title="get /api/mailbox/">client.mailbox.<a href="./src/resources/mailbox.ts">list</a>({ ...params }) -> InboundEmailResponsesDocumentsNumberPage</code>
- <code title="get /api/mailbox/{inbound_email_id}/attachments/{filename}">client.mailbox.<a href="./src/resources/mailbox.ts">downloadAttachment</a>(filename, { ...params }) -> Response</code>
- <code title="post /api/mailbox/{inbound_email_id}/reprocess">client.mailbox.<a href="./src/resources/mailbox.ts">reprocess</a>(inboundEmailID) -> InboundEmailResponse</code>

# Stats

Types:

- <code><a href="./src/resources/stats.ts">StatRetrieveResponse</a></code>

Methods:

- <code title="get /api/stats">client.stats.<a href="./src/resources/stats.ts">retrieve</a>({ ...params }) -> StatRetrieveResponse</code>

# Conversion

## Pdf

Types:

- <code><a href="./src/resources/conversion/pdf.ts">PdfCreateResponse</a></code>
- <code><a href="./src/resources/conversion/pdf.ts">PdfRetrieveResponse</a></code>

Methods:

- <code title="post /api/conversion/pdf">client.conversion.pdf.<a href="./src/resources/conversion/pdf.ts">create</a>({ ...params }) -> PdfCreateResponse</code>
- <code title="get /api/conversion/pdf/{task_id}">client.conversion.pdf.<a href="./src/resources/conversion/pdf.ts">retrieve</a>(taskID) -> PdfRetrieveResponse</code>
- <code title="get /api/conversion/pdf/{task_id}/result">client.conversion.pdf.<a href="./src/resources/conversion/pdf.ts">retrieveResult</a>(taskID) -> DocumentCreateFromPdfResponse</code>
