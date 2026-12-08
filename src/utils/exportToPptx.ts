import PptxGenJS from 'pptxgenjs';
import {
  CaseWorkspace,
  SlideItem,
  getEffectiveEpistemicStatus,
} from '../types/caseTypes';

function createPptxInstance(): PptxGenJS {
  const MaybeDefault = PptxGenJS as unknown as {
    default?: new () => PptxGenJS;
  };
  const Ctor = MaybeDefault.default ?? (PptxGenJS as unknown as new () => PptxGenJS);
  return new Ctor();
}

export function buildPptxPresentation(workspace: CaseWorkspace): PptxGenJS {
  const pptx = createPptxInstance();
  pptx.layout = 'LAYOUT_16x9'; // 10 x 5.625 inches
  pptx.author = 'CaseCraft Studio Prototype (Sample Mode)';
  pptx.company = workspace.brief.companyName;
  pptx.subject = workspace.brief.governingDecision;
  pptx.title = `${workspace.brief.caseTitle} [SAMPLE PROTOTYPE]`;

  const totalSlides = workspace.slides.length;

  workspace.slides.forEach((slideItem: SlideItem, index: number) => {
    const slide = pptx.addSlide();
    const isCover = slideItem.layoutType === 'title_hero';
    const isAppendix = slideItem.section === 'appendix';

    // Slide Background
    slide.background = { color: isCover ? '0F172A' : 'FFFFFF' };

    // Top Sample / Section Header Bar
    const sampleBannerText = workspace.brief.isSample
      ? 'FICTIONAL SAMPLE PROTOTYPE — NOT REAL CASE OR LIVE RESEARCH DATA'
      : 'CUSTOM DRAFT PROTOTYPE — OFFLINE STRUCTURED DECK';

    if (isCover) {
      // Cover Kicker + Sample Pill
      slide.addText(sampleBannerText, {
        x: 0.6,
        y: 0.45,
        w: 8.8,
        h: 0.3,
        fontSize: 9,
        bold: true,
        color: 'FCD34D',
        fontFace: 'Arial',
      });

      slide.addText(slideItem.subtitleOrKicker, {
        x: 0.6,
        y: 0.9,
        w: 8.8,
        h: 0.35,
        fontSize: 11,
        color: '94A3B8',
        fontFace: 'Arial',
      });

      slide.addText(slideItem.actionTitle, {
        x: 0.6,
        y: 1.35,
        w: 8.8,
        h: 1.15,
        fontSize: 24,
        bold: true,
        color: 'FFFFFF',
        fontFace: 'Arial',
        valign: 'top',
      });

      // Cover KPI Row (Simple Editable Table)
      if (slideItem.keyMetrics.length > 0) {
        const kpiRow = slideItem.keyMetrics.map((m) => ({
          text: `${m.label}\n${m.value}`,
          options: {
            fill: { color: '1E293B' },
            color: 'F8FAFC',
            fontSize: 11,
            bold: true,
            align: 'center' as const,
            valign: 'middle' as const,
            border: { type: 'solid' as const, pt: 1, color: '334155' },
          },
        }));
        slide.addTable([kpiRow], {
          x: 0.6,
          y: 2.7,
          w: 8.8,
          h: 0.85,
          fontFace: 'Arial',
        });
      }

      // Cover Bullets
      const coverText = [
        ...slideItem.bullets.map((b) => ({
          text: b,
          options: { bullet: true, breakLine: true, fontSize: 11, color: 'E2E8F0' },
        })),
      ];
      if (coverText.length > 0) {
        slide.addText(coverText, {
          x: 0.6,
          y: 3.75,
          w: 8.8,
          h: 1.0,
          fontFace: 'Arial',
          valign: 'top',
        });
      }

      // Bottom Takeaway Strip
      slide.addText(slideItem.takeawayBanner, {
        x: 0.6,
        y: 4.95,
        w: 8.8,
        h: 0.4,
        fontSize: 10.5,
        bold: true,
        color: '38BDF8',
        fontFace: 'Arial',
      });
    } else {
      // Standard Content / Appendix Slide (100% Simple Editable Text Boxes & Tables)
      const headerLabel = `${
        isAppendix ? '[APPENDIX] ' : ''
      }${slideItem.storyStage.toUpperCase()}  |  ${slideItem.subtitleOrKicker}`;

      slide.addText(headerLabel, {
        x: 0.5,
        y: 0.25,
        w: 6.8,
        h: 0.25,
        fontSize: 8.5,
        bold: true,
        color: isAppendix ? '6D28D9' : '4F46E5',
        fontFace: 'Arial',
      });

      slide.addText('[SAMPLE PROTOTYPE]', {
        x: 7.4,
        y: 0.25,
        w: 2.1,
        h: 0.25,
        fontSize: 8,
        bold: true,
        align: 'right',
        color: 'B45309',
        fontFace: 'Arial',
      });

      // Assertion Action Title
      slide.addText(slideItem.actionTitle, {
        x: 0.5,
        y: 0.52,
        w: 9.0,
        h: 0.72,
        fontSize: 15.5,
        bold: true,
        color: '0F172A',
        fontFace: 'Arial',
        valign: 'top',
      });

      // KPI Callout Row (if present)
      let contentStartY = 1.32;
      if (slideItem.keyMetrics.length > 0) {
        const kpiCells = slideItem.keyMetrics.map((m) => ({
          text: `${m.label}:  ${m.value}`,
          options: {
            fill: { color: 'F1F5F9' },
            color: '0F172A',
            fontSize: 9.5,
            bold: true,
            align: 'center' as const,
            valign: 'middle' as const,
            border: { type: 'solid' as const, pt: 0.75, color: 'CBD5E1' },
          },
        }));
        slide.addTable([kpiCells], {
          x: 0.5,
          y: 1.28,
          w: 9.0,
          h: 0.42,
          fontFace: 'Arial',
        });
        contentStartY = 1.82;
      }

      // Two-Column Editable Content Region
      const colHeight = 2.65;

      // Left Column Heading + Bullets
      slide.addText(slideItem.primaryHeading || 'Key Points', {
        x: 0.5,
        y: contentStartY,
        w: 4.35,
        h: 0.3,
        fontSize: 11,
        bold: true,
        color: '1E293B',
        fill: { color: 'E2E8F0' },
        fontFace: 'Arial',
      });

      const leftBullets =
        slideItem.bullets.length > 0
          ? slideItem.bullets.map((b) => ({
              text: b,
              options: {
                bullet: true,
                breakLine: true,
                fontSize: 9.5,
                color: '1E293B',
              },
            }))
          : [{ text: 'Edit primary points', options: { fontSize: 9.5, color: '64748B' } }];

      slide.addText(leftBullets, {
        x: 0.5,
        y: contentStartY + 0.34,
        w: 4.35,
        h: colHeight - 0.34,
        fontFace: 'Arial',
        valign: 'top',
        lineSpacingMultiple: 1.12,
      });

      // Right Column Heading + Bullets
      slide.addText(slideItem.secondaryHeading || 'Implications & Details', {
        x: 5.15,
        y: contentStartY,
        w: 4.35,
        h: 0.3,
        fontSize: 11,
        bold: true,
        color: '1E293B',
        fill: { color: 'EEF2FF' },
        fontFace: 'Arial',
      });

      const rightBullets =
        slideItem.secondaryBullets.length > 0
          ? slideItem.secondaryBullets.map((b) => ({
              text: b,
              options: {
                bullet: true,
                breakLine: true,
                fontSize: 9.5,
                color: '1E293B',
              },
            }))
          : [{ text: 'Edit secondary points', options: { fontSize: 9.5, color: '64748B' } }];

      slide.addText(rightBullets, {
        x: 5.15,
        y: contentStartY + 0.34,
        w: 4.35,
        h: colHeight - 0.34,
        fontFace: 'Arial',
        valign: 'top',
        lineSpacingMultiple: 1.12,
      });

      // Bottom "So What?" Takeaway Bar
      slide.addText(`Key Takeaway: ${slideItem.takeawayBanner}`, {
        x: 0.5,
        y: 4.58,
        w: 9.0,
        h: 0.38,
        fontSize: 9.5,
        bold: true,
        color: '0F172A',
        fill: { color: 'F8FAFC' },
        line: { color: '94A3B8', pt: 0.75 },
        fontFace: 'Arial',
        valign: 'middle',
      });

      // Source Footnotes & Epistemic Hypothesis Flag
      const citedItems = workspace.evidenceRegistry.filter((ev) =>
        slideItem.citedEvidenceIds.includes(ev.id)
      );
      const unverifiedHyps = workspace.hypotheses.filter(
        (h) =>
          slideItem.linkedHypothesisIds.includes(h.id) &&
          getEffectiveEpistemicStatus(h, workspace.evidenceRegistry) === 'hypothesis'
      );

      const footnoteParts: string[] = [];
      if (citedItems.length > 0) {
        footnoteParts.push(
          'Sources: ' +
            citedItems
              .map((c) => `[${c.code}] ${c.sourceTitle} (${c.sourceUrl})`)
              .join('  |  ')
        );
      } else {
        footnoteParts.push('Sources: None cited on this slide');
      }

      if (unverifiedHyps.length > 0) {
        footnoteParts.push(
          `HYPOTHESIS NOTICE: Includes unverified ${unverifiedHyps
            .map((h) => h.code)
            .join(', ')} — validate in pilot`
        );
      }

      slide.addText(footnoteParts.join('   •   '), {
        x: 0.5,
        y: 5.05,
        w: 8.1,
        h: 0.42,
        fontSize: 7.5,
        color: unverifiedHyps.length > 0 ? 'B45309' : '64748B',
        fontFace: 'Arial',
        valign: 'top',
      });

      // Slide Number
      slide.addText(`${index + 1} / ${totalSlides}`, {
        x: 8.7,
        y: 5.08,
        w: 0.8,
        h: 0.25,
        fontSize: 8,
        align: 'right',
        color: '64748B',
        fontFace: 'Arial',
      });
    }

    // Native Editable PowerPoint Speaker Notes
    if (slideItem.speakerNotes?.trim()) {
      slide.addNotes(slideItem.speakerNotes.trim());
    }
  });

  return pptx;
}

export async function downloadWorkspacePptx(workspace: CaseWorkspace): Promise<string> {
  const pptx = buildPptxPresentation(workspace);
  const safeSlug = workspace.brief.companyName
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 36);
  const filename = `${safeSlug || 'Sample_Case'}_Presentation.pptx`;
  await pptx.writeFile({ fileName: filename });
  return filename;
}
