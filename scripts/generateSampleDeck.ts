import * as fs from 'node:fs';
import * as path from 'node:path';
import { HARBORLEAF_SAMPLE_WORKSPACE } from '../src/data/sampleCases';
import { buildPptxPresentation } from '../src/utils/exportToPptx';

async function main() {
  const outDir = path.resolve(process.cwd(), 'sample-output');
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(
    outDir,
    'HarborLeaf_Sample_Case_Presentation.pptx'
  );

  const pptx = buildPptxPresentation(HARBORLEAF_SAMPLE_WORKSPACE);
  await pptx.writeFile({ fileName: outFile });

  const stat = fs.statSync(outFile);
  console.log(`Generated editable PPTX: ${outFile} (${stat.size} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
