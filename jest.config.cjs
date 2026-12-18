module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/tests'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  moduleNameMapper: { '\\.css$': '<rootDir>/tests/styleMock.cjs' },
  collectCoverageFrom: ['src/**/*.{js,jsx}', 'server/data.js', 'server/schema.js', 'server/app.js', '!src/main.jsx'],
  coverageThreshold: { global: { statements: 70, branches: 70, functions: 70, lines: 70 } },
};
