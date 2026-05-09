describe('Testes e2e - Tela de login', () => {
  it('Preencher com dados válidos', () => {
    cy.visit('http://localhost:3000/')

    // Preencher campo de email com dados reais.
    cy.get('#email').click().type('gabriel@email.com')
    // Preencher campo de senha com dados reais.
    cy.get('#password').click().type('123456')
  })
})