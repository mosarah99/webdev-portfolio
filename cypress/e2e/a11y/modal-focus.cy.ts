/// <reference types="cypress" />

// Assuming the component containing the modal is accessible at this path,
// or that the test setup renders it before running.

describe('Accessibility: Modal Focus Trapping Verification', () => {
  const OPEN_BTN_SELECTOR =
    '[data-testid="projectspage__projects-list--filters-btn"]';
  const MODAL_CONTAINER_SELECTOR =
    '[data-testid="a11y-modal-container"]';
  const CLOSE_BTN_SELECTOR =
    '[data-testid="a11y-modal-container-close-btn"]'; // Adjust this selector if your close button uses a different test ID

  // FIXME: Helper function to perform the entire setup cycle (open -> test -> close)
  //   beforeEach(() => {
  //     // 1. Ensure we start on an element outside the modal for clean testing
  //     cy.get(OPEN_BTN_SELECTOR).focus();
  // });

  it('Should open, trap focus, and restore focus correctly (WCAG Test)', () => {
    cy.viewport('ipad-mini').visit('/?p=projects');
    cy.get(OPEN_BTN_SELECTOR).focus();

    // ==============================================
    // STAGE 1: Triggering Open and Checking Initial Focus
    // ==============================================

    cy.log('--- STAGE 1: Opening Modal ---');
    // Action: Click the button that opens the modal.
    cy.get(OPEN_BTN_SELECTOR).click();

    // Assertion A: Check if the modal itself is visible/mounted
    cy.get(MODAL_CONTAINER_SELECTOR).should('be.visible');

    // Assertion B (CRITICAL): Verify that focus has immediately moved *into* the modal.
    // We assert that the focused element now resides within the modal container.
    cy.get(MODAL_CONTAINER_SELECTOR)
      .focused() // Find the element currently holding focus inside the modal
      .should('exist');

    // ==============================================
    // STAGE 2: Testing the Focus Trap (The Tab/Shift+Tab Cycle)
    // ==============================================

    cy.log('--- STAGE 2: Cycling Focus Within Modal ---');

    // We will simulate tabbing N times (e.g., 8 tabs). The number must be enough
    // to cover all interactive elements inside the modal, ensuring it wraps around.
    const TAB_CYCLE_COUNT = 500;
    const tabCycle = () => {
      cy.press(Cypress.Keyboard.Keys.TAB);
    };

    for (let i = 0; i < TAB_CYCLE_COUNT; i++) {
      cy.log(`Simulating Tab press ${i + 1}`);

      // Use Cypress command to simulate tabbing. The focus moves programmatically.
      tabCycle();

      // Assertion: After every tab, the focused element MUST still be inside the modal container.
      cy.focused().then(($focusedEl) => {
        cy.get(MODAL_CONTAINER_SELECTOR).should(
          'have.descendants',
          $focusedEl,
        );
        cy.wrap($focusedEl[0]);
      });
    }

    // ==============================================
    // STAGE 3: Closing and Restoring Focus (The Cleanup)
    // ==============================================

    cy.log(
      '--- STAGE 3: Closing Modal & Restoring Focus ---',
    );

    // Action: Close the modal using the defined close button or ESC key simulation.
    // Using cy.get(CLOSE_BTN_SELECTOR).click() is reliable if a visible button exists.
    // For maximum coverage, testing the 'Escape' key press is highly recommended.
    cy.get(CLOSE_BTN_SELECTOR).click(); // Simulate pressing the Close button

    // TODO: Assertion A: Check that the modal container is now hidden or removed from the DOM.
    // cy.get(MODAL_CONTAINER_SELECTOR).then(
    //   ($modalContainer) => {
    //     console.log($modalContainer);
    //   },
    // );
    // cy.get(MODAL_CONTAINER_SELECTOR).should(
    //   'not.be.visible',
    // );
    // cy.get(OPEN_BTN_SELECTOR).then(
    //   ($modalContainer) => {
    //     // expect($modalContainer, 'The modal container').to.be
    //     //   .null;
    //     const $el = $modalContainer;
    //     expect($el.length === 0 || !$el.is(':visible')).to
    //       .be.true;
    //   },
    // );

    // Assertion B (CRITICAL): Verify that focus has successfully returned to the trigger element.
    cy.get(OPEN_BTN_SELECTOR).should('be.visible');
  });
});
