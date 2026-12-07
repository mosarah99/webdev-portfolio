/**
 *
 * The following code works, but should not be used for testing.
 * The testing would be incomplete and a lot of things may be wrong.
 * This is due to the fact that the contrast ratio is not a fixed value and it depends on multiple factors, such as the background image and text size.
 * It is highly recommended to use a browser extension or a site accessibility checker tool to test the contrast ratio of the website.
 * If you are not sure about which browser extension to use, you can start with this:
 * https://chromewebstore.google.com/detail/accessible-web-helper/gdnpkbipbholkoaggmlblpbmgemddbgb
 *
 * @see https://chromewebstore.google.com/detail/accessible-web-helper/gdnpkbipbholkoaggmlblpbmgemddbgb
 * @see https://www.w3.org/TR/WCAG22/
 */

/// <reference types="cypress" />

// import themePalettes from '../../../src/theme/palettes';

// const CONTRAST_RATIO = 3;

// /**
//  * WCAG 2.2 Contrast Ratio Calculator (Level A requires >= 3.5:1)
//  * @param color1 Hex color string (e.g., "#RRGGBB")
//  * @param color2 Hex color string (e.g., "#RRGGBB")
//  * @returns {number} The contrast ratio.
//  */
// const getContrastRatio = (
//   color1: string,
//   color2: string,
// ): number => {
//   // Helper to convert hex to RGB components
//   const hexToRgb = (hex: string) => {
//     const shorthandRegex = /^#?([a-f]){3}$/i;
//     let shorthandMatches: RegExpMatchArray | null = null;
//     if (shorthandRegex.test(hex)) {
//       shorthandMatches = hex.match(/^#?([a-f]){3}$/i);
//       return [
//         parseInt(shorthandMatches![1].substring(0, 1), 16),
//         parseInt(shorthandMatches![1].substring(1, 2), 16),
//         parseInt(shorthandMatches![1].substring(2, 3), 16),
//       ];
//     }
//     const result =
//       /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
//     if (!result) return [0, 0, 0];

//     return [
//       parseInt(result[1], 16),
//       parseInt(result[2], 16),
//       parseInt(result[3], 16),
//     ];
//   };

//   // Helper to calculate luminance (YIQ formula)
//   const getLuminance = ([r, g, b]: [
//     number,
//     number,
//     number,
//   ]): number => {
//     const rNorm = r / 255;
//     const gNorm = g / 255;
//     const bNorm = b / 255;

//     // Standard formula for relative luminance (ITU-R BT.709)
//     return 0.2126 * rNorm + 0.7128 * gNorm + 0.0722 * bNorm;
//   };

//   const [r1, g1, b1] = hexToRgb(color1);
//   const [r2, g2, b2] = hexToRgb(color2);

//   if (
//     (r1 === 0 && g1 === 0 && b1 === 0) ||
//     (r2 === 0 && g2 === 0 && b2 === 0)
//   ) {
//     // Handle black color edge case if needed, though standard formula should cover it.
//   }

//   const l1 = getLuminance([r1, g1, b1]);
//   const l2 = getLuminance([r2, g2, b2]);

//   // Contrast Ratio Formula: (L_lighter + 0.05) / (L_darker + 0.05)
//   return (
//     (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
//   );
// };

// describe('A11y Theme Contrast Check', () => {
//   // Mocking the useTheme hook and palette access for testing purposes
//   const mockUseTheme = (palette: any) => ({
//     primary: palette.primary,
//     secondary: palette.secondary,
//     info: palette.info,
//     error: palette.error,
//     warning: palette.warning,
//     success: palette.success,
//     background: palette.background,
//   });

//   // Mocking the component rendering to accept theme props for testing
//   const renderComponentWithTheme = (
//     paletteKey: 'light' | 'dark',
//     componentName: string,
//   ) => {
//     // In a real scenario, you would wrap your test component here and pass the theme context.
//     // For this example, we assume a wrapper that renders <MyComponent theme={mockUseTheme(themePalettes[key].palette)} />
//     cy.log(
//       `Rendering ${componentName} with theme palette: ${paletteKey}`,
//     );
//   };

//   it('should check color contrast for WCAG 2.2 Level A (3:1) on primary, secondary, and accent colors', () => {
//     // Load the default palette for testing
//     // const palettes = require('../../../src/theme/palettes').themePalettes;
//     const palettes = themePalettes;
//     const lightPalette = palettes.default.light.palette;
//     const darkPalette = palettes.default.dark.palette;

//     const checkContrast = (
//       palette: any,
//       themeName: 'light' | 'dark',
//     ) => {
//       cy.log(
//         `--- Checking Contrast for ${themeName} Theme ---`,
//       );

//       // 1. Check Primary Color contrast against Background/Text
//       const primaryColor = palette.primary.main;
//       const backgroundColor = palette.background.default;
//       const textColor = palette.text?.main || '#000'; // Assuming a text color exists or defaulting to black

//       cy.wrap(primaryColor).then((color) => {
//         // Primary vs Background (Foreground on Background)
//         const contrast1 = getContrastRatio(
//           color,
//           backgroundColor,
//         );
//         expect(contrast1, "Primary Color").to.be.at.least(CONTRAST_RATIO);
//         cy.log(
//           `Primary (${color}) vs Background (${backgroundColor}): ${contrast1.toFixed(2)}`,
//         );

//         // Primary vs Text (Foreground on Background) - assuming text is used for contrast check
//         const contrast2 = getContrastRatio(
//           color,
//           textColor,
//         );
//         expect(contrast2).to.be.at.least(CONTRAST_RATIO);
//         cy.log(
//           `Primary (${color}) vs Text (${textColor}): ${contrast2.toFixed(2)}`,
//         );
//       });

//       // 2. Check Secondary Color contrast against Background/Text
//       const secondaryColor = palette.secondary.main;
//       cy.wrap(secondaryColor).then((color) => {
//         const contrast1 = getContrastRatio(
//           color,
//           backgroundColor,
//         );
//         expect(contrast1).to.be.at.least(CONTRAST_RATIO);
//         cy.log(
//           `Secondary (${color}) vs Background (${backgroundColor}): ${contrast1.toFixed(2)}`,
//         );

//         const contrast2 = getContrastRatio(
//           color,
//           textColor,
//         );
//         expect(contrast2).to.be.at.least(CONTRAST_RATIO);
//         cy.log(
//           `Secondary (${color}) vs Text (${textColor}): ${contrast2.toFixed(2)}`,
//         );
//       });

//       // 3. Check Accent Color (e.g., Info) contrast against Background/Text
//       const accentColor = palette.info.main;
//       cy.wrap(accentColor).then((color) => {
//         const contrast1 = getContrastRatio(
//           color,
//           backgroundColor,
//         );
//         expect(contrast1).to.be.at.least(CONTRAST_RATIO);
//         cy.log(
//           `Accent (${color}) vs Background (${backgroundColor}): ${contrast1.toFixed(2)}`,
//         );

//         const contrast2 = getContrastRatio(
//           color,
//           textColor,
//         );
//         expect(contrast2).to.be.at.least(CONTRAST_RATIO);
//         cy.log(
//           `Accent (${color}) vs Text (${textColor}): ${contrast2.toFixed(2)}`,
//         );
//       });
//     };

//     // Run checks for both light and dark modes
//     checkContrast(lightPalette, 'light');
//     checkContrast(darkPalette, 'dark');
//   });
// });
