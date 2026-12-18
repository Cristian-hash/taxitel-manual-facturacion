export type PdfDocumentName = string;

export type KnowledgeClassification = 'DOC' | 'INF' | 'PEN';

export interface DuplicateSourceEntry {
  readonly document: PdfDocumentName;
  readonly page: number;
}

export interface SourceReference {
  readonly document: PdfDocumentName;
  readonly page: number;
  readonly duplicateSources?: readonly DuplicateSourceEntry[];
  readonly classification: KnowledgeClassification;
  readonly evidenceNote?: string;
}
