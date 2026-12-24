import EInvoice from 'e-invoice-api';
import { jsonResponse, stubClient } from './stub-client';

const lookupResponse = (errorCode: EInvoice.LookupErrorCode | null): EInvoice.LookupRetrieveResponse => {
  const error = errorCode === null ? null : 'Lookup failed';
  return {
    businessCard: { entities: [], queryTimeMs: 0, status: 'error', error, errorCode },
    certificates: [{ status: 'error', details: null, error, errorCode }],
    dnsInfo: { dnsRecords: [], smlHostname: 'sml.example.com', status: 'error', error, errorCode },
    errors: error === null ? [] : [error],
    executionTimeMs: 12,
    queryMetadata: {
      identifierScheme: '0208',
      identifierValue: '1018265814',
      smlDomain: 'sml.example.com',
      timestamp: '2026-12-17T10:00:00Z',
      version: '1',
    },
    serviceMetadata: {
      endpoints: [{ documentTypes: [], status: 'error', url: 'https://smp.example.com', error, errorCode }],
      queryTimeMs: 0,
      status: 'error',
      error,
      errorCode,
    },
    status: 'error',
  };
};

describe('resource lookup', () => {
  test('retrieve: sends the Peppol id as a query param', async () => {
    const { client, requests } = stubClient(() => jsonResponse(lookupResponse(null)));

    await client.lookup.retrieve({ peppol_id: '0208:1018265814' });

    expect(requests).toHaveLength(1);
    expect(requests[0]!.method).toEqual('GET');
    expect(requests[0]!.url.pathname).toEqual('/api/lookup');
    expect(Object.fromEntries(requests[0]!.url.searchParams)).toEqual({ peppol_id: '0208:1018265814' });
  });

  test.each<EInvoice.LookupErrorCode | null>(['timeout', 'dns_not_found', null])(
    'retrieve: returns errorCode %s for every part of the lookup',
    async (errorCode) => {
      const { client } = stubClient(() => jsonResponse(lookupResponse(errorCode)));

      const response = await client.lookup.retrieve({ peppol_id: '0208:1018265814' });

      const errorCodes: Array<EInvoice.LookupErrorCode | null | undefined> = [
        response.businessCard.errorCode,
        response.certificates[0]!.errorCode,
        response.dnsInfo.errorCode,
        response.serviceMetadata.errorCode,
        response.serviceMetadata.endpoints[0]!.errorCode,
      ];
      expect(errorCodes).toEqual([errorCode, errorCode, errorCode, errorCode, errorCode]);
    },
  );
});
