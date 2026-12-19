/// <reference types="cypress" />

import pages from './Pages';

describe('Heading Hierarchy in main', () => {
  interface Heading {
    index: number;
    level: number;
    text: string;
    element: HTMLElement;
  }

  const verifyHeadingHierarchy = (
    parentSelector: string = 'body',
  ) => {
    const headings: Heading[] = [];
    cy.get(parentSelector)
      .find('h1,h2,h3,h4,h5,h6')
      .then(($headings) => {
        $headings.each((index, $heading) => {
          const heading: Heading = {
            index,
            level: parseInt($heading.tagName.slice(1)),
            text: $heading.innerText.substring(0, 50),
            element: $heading,
          };

          headings.push(heading);

          headings.sort((a, b) => a.index - b.index);

          if (headings[0]?.level !== 1) {
            cy.log(
              'SEO: The first heading should be a H1. Found Level: ' +
                headings[0]?.level,
            );
          }

          for (
            let currentIdx = 0;
            currentIdx < headings.length - 1;
            currentIdx++
          ) {
            expect(
              headings[currentIdx + 1].level,
              'Next heading level',
            ).to.be.within(
              1,
              headings[currentIdx].level + 1,
            );
          }
        });
      });
  };

  pages.forEach((page) => {
    it(`tests on ${page}`, () => {
      cy.visit(page);

      cy.log('testing <main>');
      verifyHeadingHierarchy('main');
    });
  });
});
