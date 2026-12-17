import { readDocumentBaseHref, resolveAppAssetUrl } from './asset-url.util';

describe('asset-url.util', () => {
  it('preserves root-relative URLs when baseHref is /', () => {
    expect(resolveAppAssetUrl('/content/modules.json', '/')).toBe('/content/modules.json');
    expect(resolveAppAssetUrl('content/parte1/module.json', '/')).toBe(
      '/content/parte1/module.json'
    );
  });

  it('prefixes subpath baseHref cleanly for GitHub Pages builds', () => {
    expect(
      resolveAppAssetUrl('/content/modules.json', '/taxitel-manual-facturacion/')
    ).toBe('/taxitel-manual-facturacion/content/modules.json');
    expect(
      resolveAppAssetUrl(
        '/content/parte4/img/p4-pg02-oferta-vale.webp',
        '/taxitel-manual-facturacion'
      )
    ).toBe('/taxitel-manual-facturacion/content/parte4/img/p4-pg02-oferta-vale.webp');
  });

  it('leaves external or data URLs untouched', () => {
    expect(
      resolveAppAssetUrl('https://example.com/a.webp', '/taxitel-manual-facturacion/')
    ).toBe('https://example.com/a.webp');
    expect(
      resolveAppAssetUrl('data:image/png;base64,AAA', '/taxitel-manual-facturacion/')
    ).toBe('data:image/png;base64,AAA');
  });

  it('reads <base href> from document with / fallback', () => {
    const doc = document.implementation.createHTMLDocument('test');
    expect(readDocumentBaseHref(doc)).toBe('/');

    const base = doc.createElement('base');
    base.setAttribute('href', '/taxitel-manual-facturacion/');
    doc.head.appendChild(base);
    expect(readDocumentBaseHref(doc)).toBe('/taxitel-manual-facturacion/');
  });
});
