

function parseExpiry(expiryString) {
  if (!expiryString) return null;

  console.log("some data has been arrived in parse expiry", expiryString);


  const now = Date.now();
  const number = parseInt(expiryString); // extract number part
  const unit = expiryString.replace(/[0-9]/g, '').toLowerCase(); // extract unit part

  switch (unit) {
    case 'm':
    case 'min':
    case 'mins':
    case 'minute':
    case 'minutes':
      console.log("This will expier in minute");

      return new Date(now + number * 60 * 1000);

    case 'hour':
    case 'hours':
    case 'hr':
    case 'h':
      console.log("This will expier in hour");
      return new Date(now + number * 60 * 60 * 1000);

    case 'day':
    case 'days':
    case 'd':
      console.log("This will expier in days");
      return new Date(now + number * 24 * 60 * 60 * 1000);

    case 'year':
    case 'years':
    case 'y':
      console.log("This will expier in year");
      return new Date(now + number * 365 * 24 * 60 * 60 * 1000);

    default:
      return null;
  }
}


module.exports = parseExpiry;

