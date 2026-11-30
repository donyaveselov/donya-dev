// "Screenshots" for the project documents, by shot kind: Verifikat and Kompi screens rebuilt in HTML from the real
// products (verifikat.ts, kompi.ts), and real screenshots of the Wax site and the Offgrid app.
import type { Lang } from '../../../../types';
import waxLanding from '../../../../assets/wax-landing.jpg';
import waxReveal from '../../../../assets/wax-reveal.jpg';
import offgridChat from '../../../../assets/offgrid-chat.jpg';
import offgridModels from '../../../../assets/offgrid-models.jpg';
import { kompyPdf, kompyQuiz, kompyReport } from './kompi';
import { batches, exports, verify } from './verifikat';

/** An SVG frame of the document's 480 x 300 picture slot. */
function frame(body: string, bg: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="xpa-mock-svg" role="img"><rect width="480" height="300" fill="${bg}"/>${body}</svg>`;
}

const photo = (src: string) => (): string => frame(`<image href="${src}" width="480" height="300"/>`, '#000');

export type MockFn = (lang: Lang) => string;

export const MOCKS: Readonly<Record<string, MockFn>> = {
  verify,
  batches,
  exports,
  'wax-landing': photo(waxLanding),
  'wax-reveal': photo(waxReveal),
  'kompy-quiz': kompyQuiz,
  'kompy-report': kompyReport,
  'kompy-pdf': kompyPdf,
  'offgrid-chat': photo(offgridChat),
  'offgrid-models': photo(offgridModels),
};
