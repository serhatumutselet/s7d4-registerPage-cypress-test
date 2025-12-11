//testcypress/e2e/register.cy.js
const errorMessages = { ad: "Ad alanı boş bırakılamaz", soyad: "Soyad alanı boş bırakılamaz", email: "Email alanı boş bırakılamaz", password: "Password alanı boş bırakılamaz" }; 
describe('Register Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/')
  })
  describe('Error Messages', () => {
  it('name input throws error for 2 chars', () => {
    //cy.visit('http://localhost:5173/')
    cy.get('[data-cy="ad-input"]').type('se')
    cy.contains(errorMessages.ad);
    })
it('Surname input throws error for 2 chars', () => {
    //cy.visit('http://localhost:5173/')
    cy.get('[data-cy="soyad-input"]').type('se')
    cy.contains(errorMessages.soyad);
    });
    it('Email input throws error for 2 chars', () => {
    //cy.visit('http://localhost:5173/')
    cy.get('[data-cy="email-input"]').type('serhatumut@')
    cy.contains(errorMessages.email);
    });
    it('Password input throws error for 1234', () => {
    //  cy.visit('http://localhost:5173/')
    cy.get('[data-cy="password-input"]').type('1234')
    cy.contains(errorMessages.password);
    });
     it('button is disabled ', () => {
    // cy.visit('http://localhost:5173/')
    cy.get('[data-cy="password-input"]').type('1234')
    cy.get('[data-cy="submit-button"]').should('be.disabled');
    });
  });
  describe('Form inputs validated', () => {
  it('button enabled with valid inputs', () => {
    //cy.visit('http://localhost:5173/')
    cy.get('[data-cy="ad-input"]').type('serhat')
    cy.get('[data-cy="soyad-input"]').type('selet')
    cy.get('[data-cy="email-input"]').type('serhatumutselet@gmail.com')
    cy.get('[data-cy="password-input"]').type('SerhatUmut@1234')
    cy.get('[data-cy="submit-button"]').should('be.enabled');
    })
    
  });
});
