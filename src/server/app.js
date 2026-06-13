const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

// ⚠️ Must load env vars BEFORE requiring routes/services
dotenv.config({ path: path.join(__dirname, '../../.env') });

const chatRoutes = require('./routes/chat');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api/chat', chatRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});