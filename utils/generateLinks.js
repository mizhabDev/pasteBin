const crypto = require('crypto');

function generateRandomLink() {
  
  return crypto.randomBytes(4).toString('hex') ;
}

console.log(generateRandomLink());



module.exports = generateRandomLink;