export function randomString(length = 6) {
  return Math.random().toString(36).substring(2, 2 + length);
}

export function randomCheckoutInfo() {
  return {
    firstName: 'Test' + randomString(),
    lastName: 'User' + randomString(),
    postalCode: String(Math.floor(10000 + Math.random() * 90000)),
  };
}

