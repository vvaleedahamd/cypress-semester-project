describe("Task 1 - Navigation tests", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login();
    cy.url().should("include", "/inventory.html");
  });

  it("Navigation Test 1: opens item details page from inventory", () => {
    cy.get('[data-test="item-4-title-link"]').click();

    cy.url().should("include", "/inventory-item.html");
    cy.get('[data-test="inventory-item-name"]').should("have.text", "Sauce Labs Backpack");
  });

  it("Navigation Test 2: visits inventory and cart pages in sequence", () => {
    cy.get('[data-test="title"]').should("have.text", "Products");
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.url().should("include", "/cart.html");
    cy.get('[data-test="title"]').should("have.text", "Your Cart");
  });
});
