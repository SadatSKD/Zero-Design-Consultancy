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
  const collection = mongoose.connection.collection('portfolios');
  await collection.updateMany({}, { $set: { isFeatured: true } });
  const portfolios = await collection.find({}).toArray();
  console.log(portfolios.map(p => ({ title: p.title, isFeatured: p.isFeatured, slug: p.slug })));
  process.exit(0);
});
