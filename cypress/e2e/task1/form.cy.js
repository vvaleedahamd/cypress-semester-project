describe("Task 1 - Form test", () => {
  it("Form Test 1: fills checkout form and reaches overview page", () => {
    cy.visit("/");
    cy.login();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type("Ali");
    cy.get('[data-test="lastName"]').type("Student");
    cy.get('[data-test="postalCode"]').type("54000");
    cy.get('[data-test="continue"]').click();

    cy.url().should("include", "/checkout-step-two.html");
    cy.get('[data-test="title"]').should("have.text", "Checkout: Overview");
  });
});
