import { jest } from '@jest/globals';

// MOCK MODULES AVANT IMPORT

const mockQuery = jest.fn();

jest.unstable_mockModule('../db.js', () => ({
  default: { query: mockQuery }
}));

jest.unstable_mockModule('bcrypt', () => ({
  default: {
    hash: jest.fn(),
    compare: jest.fn()
  }
}));

jest.unstable_mockModule('jsonwebtoken', () => ({
  default: {
    sign: jest.fn()
  }
}));

// TEST REGISTER

const { createUser, loginUser } = await import('../controllers/usersController.js');
const bcrypt = (await import('bcrypt')).default;
const jwt = (await import('jsonwebtoken')).default;

test('createUser crée un utilisateur', async () => {
  const req = {
    body: { email: 'test@mail.com', password: '12345678' }
  };

  const res = {
    json: jest.fn(),
    status: jest.fn().mockReturnThis()
  };

  bcrypt.hash.mockResolvedValue('hashedPassword');

  mockQuery.mockResolvedValue({
    rows: [{ id: 1, email: 'test@mail.com' }]
  });

  await createUser(req, res);

  expect(bcrypt.hash).toHaveBeenCalled();
  expect(mockQuery).toHaveBeenCalled();
  expect(res.json).toHaveBeenCalledWith({
    id: 1,
    email: 'test@mail.com'
  });
});

// TEST LOGIN

test('loginUser retourne un token si ok', async () => {
  const req = {
    body: { email: 'test@mail.com', password: '12345678' }
  };

  const res = {
    json: jest.fn(),
    status: jest.fn().mockReturnThis()
  };

  mockQuery.mockResolvedValue({
    rows: [{ id: 1, email: 'test@mail.com', password: 'hashed' }]
  });

  bcrypt.compare.mockResolvedValue(true);
  jwt.sign.mockReturnValue('fakeToken');

  await loginUser(req, res);

  expect(bcrypt.compare).toHaveBeenCalled();
  expect(jwt.sign).toHaveBeenCalled();
  expect(res.json).toHaveBeenCalledWith({ token: 'fakeToken' });
});