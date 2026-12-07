import express from 'express';

import invoiceRouter from './routes/invoice.route.ts';

const app = express();

app.get('/api/health', (_request, response) => {
  response.status(200).json({ status: 'ok' });
});

app.use('/api/invoices', invoiceRouter);

app.use(express.static('../web/dist'));

app.use((_request, response) => {
  response.status(404).json({
    error: {
      status: 404,
      message: 'Recurso não encontrado.'
    }
  });
});

app.listen(process.env.PORT);
