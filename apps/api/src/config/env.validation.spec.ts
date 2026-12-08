import { envValidationSchema } from './env.validation.js';

describe('envValidationSchema', () => {
  it('accepts valid required database settings', () => {
    const { error } = envValidationSchema.validate({
      NODE_ENV: 'development',
      DB_HOST: 'localhost',
      DB_USERNAME: 'ledgerflow',
      DB_PASSWORD: 'local_dev_only_change_me',
      DB_DATABASE: 'ledgerflow',
    });

    expect(error).toBeUndefined();
  });
});
