const fs = require('fs');
const envConfig = fs.readFileSync('.env.local', 'utf8').split('\n').reduce((acc, line) => {
  const [key, value] = line.split('=');
  if (key && value) acc[key.trim()] = value.trim().replace(/^"|"$/g, '');
  return acc;
}, {});
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: envConfig.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: envConfig.CLOUDINARY_API_KEY,
  api_secret: "ivIKXSZ3Nmb2RzwiNCID9w0_bIM",
});



cloudinary.api.ping()
  .then(res => console.log('Ping successful:', res))
  .catch(err => {
    console.error('Ping failed:', err.message || err);
    console.error(err);
  });
