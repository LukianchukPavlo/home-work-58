import { hash, randomBytes, pbkdf2Sync, pbkdf2, timingSafeEqual } from "node:crypto";

function generateHash(input: string) {
    const inputHash = hash('sha256', input)
    return inputHash
}

console.log(generateHash('Hello, World!'))

//export function generateHash(input: string): string {
//    return createHash("sha256")
  //      .update(input)
    //    .digest("hex");
//}
//console.log(generateHash('Hello, World!'))

// function generatePasswordHash(password: string, salt: string, iterations = 10000, keylen = 64, digest = 'sha512') {
//     const receivedHash = pbkdf2Sync(password, salt, iterations, keylen, digest).toString('hex')
//     return {
//         receivedHash
//     }
        
// }

// const password = 'superSecret123'
// const salt = randomBytes(16).toString('hex')
// const passwordHash = generatePasswordHash(password, salt)
// console.log(passwordHash.receivedHash);


// function generatePasswordHash(password: string, salt: string, iterations = 10000, keylen = 64, digest = 'sha512') {
//   return new Promise<{ receivedHash: string, salt: string }>((resolve, reject) => {
//     pbkdf2(password, salt, iterations, keylen, digest, (err, derivedKey) => {
//       if (err) return reject(err);
//       resolve({
//         receivedHash: derivedKey.toString('hex'),
//         salt
//       });
//     });
//   });
// }

// const password = 'superSecret123';
// const salt = randomBytes(16).toString('hex');

// generatePasswordHash(password, salt)
//   .then(passwordHash => {
//     console.log(passwordHash.receivedHash);
//   })
//   .catch(err => {
//     console.error('Ошибка при генерации хэша:', err);
//   });

// function generatePasswordHash(
//   password:string,
//   salt:string,
//   iterations = 10000,
//   keylen = 64,
//   digest = 'sha512',
// ) {
//     const receivedHash = pbkdf2Sync(password, salt, iterations, keylen, digest).toString('hex');
//     return { receivedHash, salt}
// }

// function verifyPassword(
//     inputPassword: string,
//     storedHash: string,
//     salt: string,
//     iterations = 10000,
//     keylen = 64,
//     digest = 'sha512'
// ): boolean {
//     const computedHash = pbkdf2Sync(inputPassword, salt, iterations, keylen, digest).toString('hex');
    
//     const hashBuffer = Buffer.from(storedHash, 'hex');
//     const compareBuffer = Buffer.from(computedHash, 'hex');

//     return timingSafeEqual(hashBuffer, compareBuffer);
// }

// const originalPassword = 'superSecret123';
// const generatedsalt = randomBytes(16).toString('hex');

// const { receivedHash: storedHash, salt } = generatePasswordHash(originalPassword, generatedsalt);

// const inputPassword = 'superSecret123'
// const isCorrect = verifyPassword(inputPassword, storedHash, salt)

// console.log(isCorrect ? 'Пароль вірний.' : 'Пароль невірний.')

