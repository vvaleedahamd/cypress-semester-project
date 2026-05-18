describe("Task 2 - Assertions, aliases, custom command, beforeEach", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Assertion Practice: be.visible on login logo", () => {
    cy.get(".login_logo").should("be.visible");
  });

  it("Assertion Practice: have.text on password instructions heading", () => {
    cy.get(".login_password h4").should("have.text", "Password for all users:");
  });

  it("Assertion Practice: have.attr on password field", () => {
    cy.get('[data-test="password"]').should("have.attr", "type", "password");
  });

  it("Negative Assertion: error message should not exist before submitting", () => {
    cy.get('[data-test="error"]').should("not.exist");
  });

  it("Alias Practice: reuses aliased username field in the same test", () => {
    cy.get('[data-test="username"]').as("userInput");
    cy.get("@userInput").type("standard_user");
    cy.get("@userInput").should("have.value", "standard_user");
  });

  it("Custom Command + screenshot: logs in using cy.login()", () => {
    cy.login();
    cy.url().should("include", "/inventory.html");
    cy.get('[data-test="title"]').should("have.text", "Products");
    cy.screenshot("task2-login-success");
  });
});
