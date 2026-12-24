import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import crypto from 'crypto';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ToyyibPay Endpoint
  app.post('/api/create-bill', async (req, res) => {
    try {
      const { 
        packageName, 
        packagePrice, // e.g. 99
        date,
        time,
        name,
        email,
        phone
      } = req.body;

      const secretKey = process.env.TOYYIBPAY_SECRET_KEY;
      const categoryCode = process.env.TOYYIBPAY_CATEGORY_CODE;

      if (!secretKey || !categoryCode) {
        // Fallback for development if no keys are provided
        // We will simulate a successful payment URL
        console.warn('TOYYIBPAY_SECRET_KEY or TOYYIBPAY_CATEGORY_CODE is not set.');
        
        // Simulating redirect
        const fakeBillCode = crypto.randomBytes(4).toString('hex');
        return res.json({ 
          success: true, 
          paymentUrl: `https://dev.toyyibpay.com/${fakeBillCode}`,
          billCode: fakeBillCode,
          isSimulation: true
        });
      }

      // Prepare toyyibPay API request
      const toyyibpayUrl = 'https://dev.toyyibpay.com/index.php/api/createBill'; // Using dev environment for safety, can be changed to production
      
      const billDescription = `Siam Noir Spa Booking - ${packageName} on ${date} at ${time}`;
      const amountInSen = parseInt(packagePrice) * 100;

      const formData = new URLSearchParams();
      formData.append('userSecretKey', secretKey);
      formData.append('categoryCode', categoryCode);
      formData.append('billName', `Spa Booking: ${packageName}`);
      formData.append('billDescription', billDescription);
      formData.append('billPriceSetting', '1'); // Fixed price
      formData.append('billPayorInfo', '1'); // Require payor info
      formData.append('billAmount', amountInSen.toString());
      formData.append('billReturnUrl', `https://${req.get('host')}/payment-success`); // Replace with actual redirect
      formData.append('billCallbackUrl', `https://${req.get('host')}/api/payment-callback`);
      formData.append('billExternalReferenceNo', `BKG-${Date.now()}`);
      formData.append('billTo', name);
      formData.append('billEmail', email);
      formData.append('billPhone', phone);
      formData.append('billSplitPayment', '0');
      formData.append('billSplitPaymentArgs', '');
      formData.append('billPaymentChannel', '0'); // Any available channel
      formData.append('billContentEmail', `Thank you for booking with Siam Noir Spa! Your session for ${packageName} is confirmed for ${date} at ${time}.`);
      formData.append('billChargeToCustomer', '1'); // Bill charge to customer

      const response = await fetch(toyyibpayUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData.toString()
      });

      const data = await response.json();
      
      if (data && data.length > 0 && data[0].BillCode) {
        const billCode = data[0].BillCode;
        res.json({
          success: true,
          paymentUrl: `https://dev.toyyibpay.com/${billCode}`,
          billCode
        });
      } else {
        throw new Error(data.msg || 'Failed to create bill with toyyibPay');
      }

    } catch (error: any) {
      console.error('Error creating bill:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Set strong caching for versioned static images in both dev and production
  app.use('/images', (req, res, next) => {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    next();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(
      '/images',
      express.static(path.join(distPath, 'images'), {
        maxAge: '1y',
        immutable: true,
        etag: true,
      })
    );
    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '1y',
        immutable: true,
        etag: true,
      })
    );
    app.use(
      express.static(distPath, {
        etag: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
