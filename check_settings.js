const mongoose = require('mongoose');
const fs = require('fs');
const envConfig = fs.readFileSync('.env.local', 'utf8').split('\n').reduce((acc, line) => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    acc[match[1].trim()] = match[2].trim().replace(/^"|"$/g, '');
  }
  return acc;
}, {});

mongoose.connect(envConfig.MONGODB_URI).then(async () => {
  const settings = await mongoose.connection.collection('sitesettings').findOne({});
  console.log("Settings in DB:", JSON.stringify(settings, null, 2));
  process.exit(0);
});
