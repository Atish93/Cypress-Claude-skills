const { faker } = require('@faker-js/faker');

const dataGenerator = {
  generateUser() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      username: faker.internet.username(),
      password: faker.internet.password({ length: 12 }),
    };
  },

  generateEmail() {
    return faker.internet.email();
  },

  randomString(length = 8) {
    return faker.string.alphanumeric(length);
  },

  randomNumber(min = 1, max = 100) {
    return faker.number.int({ min, max });
  },

  generateAddress() {
    return {
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      zipCode: faker.location.zipCode(),
      country: faker.location.country(),
    };
  },
};

module.exports = dataGenerator;
