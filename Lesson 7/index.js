require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database.config');
const errorMiddleware = require('./middlewares/error.middleware');
const authRoutes = require('./routes/auth.routes');
const authorRoutes = require('./routes/author.routes');
const bookRoutes = require('./routes/book.routes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());

app.use('/uploads', express.static('uploads'));  

app.use('/api/auth', authRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);

app.get('/', (req, res) => {
  res.send('Library API is running...');
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
