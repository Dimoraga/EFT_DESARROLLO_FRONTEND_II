describe('Biblioteca "Lectura para todos"', () => {
  describe('Préstamos (REST)', () => {
    beforeEach(() => cy.visit('/'));

    it('entra directo a la página principal sin login', () => {
      cy.contains('h1', 'Tu biblioteca, siempre a mano');
      cy.contains('h2', 'Usuarios y préstamos');
      cy.get('[data-testid=user-card]').should('have.length', 8);
    });

    it('muestra los libros prestados de un usuario con ISBN y fechas', () => {
      cy.contains('Camila Rojas').click();
      cy.get('table').within(() => {
        cy.contains('th', 'ISBN');
        cy.contains('th', 'Devolución');
        cy.get('tbody tr').should('have.length.greaterThan', 0);
      });
      cy.contains('Camila Rojas').click();
      cy.get('table').should('not.exist');
    });

    it('filtra usuarios por nombre', () => {
      cy.get('input[aria-label="Buscar usuario"]').type('valentina');
      cy.get('[data-testid=user-card]').should('have.length', 1).and('contain', 'Valentina Soto');
      cy.get('input[aria-label="Buscar usuario"]').clear().type('zzzz');
      cy.contains('No se encontraron usuarios.');
    });

    it('muestra error cuando el REST falla', () => {
      cy.intercept('GET', '/api/users', { statusCode: 500 });
      cy.visit('/');
      cy.get('[role=alert]').should('contain', 'Error REST 500');
    });
  });

  describe('Catálogo (GraphQL)', () => {
    beforeEach(() => {
      cy.visit('/');
      cy.contains('[role=tab]', 'Catálogo').click();
    });

    it('lista géneros y libros con stock y prestatarios', () => {
      cy.get('[aria-label=Géneros] button').should('have.length', 6);
      cy.get('[data-testid=book-card]').first().within(() => {
        cy.contains('ISBN');
        cy.contains('Prestadas:');
        cy.contains('Disponibles:');
        cy.contains('Prestado a');
      });
    });

    it('muestra máximo 10 libros por género y permite filtrar', () => {
      cy.get('[data-testid=book-card]').should('have.length', 10); // Novela tiene 12
      cy.contains('button', 'Poesía').click().should('have.attr', 'aria-pressed', 'true');
      cy.get('[data-testid=book-card]').should('have.length', 5);
      cy.contains('Altazor');
      cy.contains('button', 'Fantasía').click();
      cy.get('[data-testid=book-card]').should('have.length', 6);
    });

    it('muestra error cuando GraphQL falla', () => {
      cy.intercept('POST', '/graphql', { statusCode: 500 });
      cy.contains('[role=tab]', 'Préstamos').click();
      cy.contains('[role=tab]', 'Catálogo').click();
      cy.get('[role=alert]').should('contain', 'Error GraphQL 500');
    });
  });

  describe('Quiénes somos y footer', () => {
    beforeEach(() => cy.visit('/'));

    it('muestra la misión de la biblioteca', () => {
      cy.contains('[role=tab]', 'Quiénes somos').click();
      cy.contains('h2', 'Quiénes somos');
      cy.contains('fomentando la lectura, la cultura y el encuentro entre las personas');
    });

    it('muestra la imagen de fondo y los datos de contacto en el footer', () => {
      cy.get('[data-testid=header-bg]').should('have.css', 'background-image').and('include', 'biblioteca-bg.svg');
      cy.get('footer').within(() => {
        cy.contains('Av. Los Robles 1345, Providencia');
        cy.contains('(22) 228 98 65');
        cy.contains('info@lecturatodos.cl');
      });
    });
  });
});
