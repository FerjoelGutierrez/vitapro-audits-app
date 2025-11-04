const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const { notFoundHandler, errorHandler } = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const auditorRoutes = require('./routes/auditorRoutes');
const programmerRoutes = require('./routes/programmerRoutes');
const igpRoutes = require('./routes/igpRoutes');
const substandardRoutes = require('./routes/substandardRoutes');
const historyRoutes = require('./routes/historyRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const configRoutes = require('./routes/configRoutes');
const importRoutes = require('./routes/importRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(compression());
app.use(morgan('dev'));

app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Auditoria Vitapro CRM API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/auditors', auditorRoutes);
app.use('/api/programmers', programmerRoutes);
app.use('/api/igp', igpRoutes);
app.use('/api/substandard', substandardRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/config', configRoutes);
app.use('/api/import', importRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
