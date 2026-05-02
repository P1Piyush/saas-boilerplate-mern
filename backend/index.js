require('dotenv').config();
const fastify = require('fastify')({ logger: true });
const mongoose = require('mongoose');

// Plugins
fastify.register(require('@fastify/cors'), { origin: '*' });
fastify.register(require('@fastify/jwt'), { secret: process.env.JWT_SECRET || 'supersecretvibe' });

// MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/saas-boilerplate')
  .then(() => console.log('✅ SaaS DB Connected'))
  .catch(err => console.error('❌ DB Error:', err));

// Routes
fastify.get('/', async () => ({ message: 'SaaS Boilerplate API' }));

fastify.post('/api/auth/login', async (request, reply) => {
  const { email } = request.body;
  const token = fastify.jwt.sign({ email });
  return { token };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3001, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();