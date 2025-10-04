# Vercel Database Setup Guide

This guide will help you set up a Vercel Postgres database for your Inventory Management application.

## Step 1: Create a Vercel Postgres Database

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to your project (`module-3`)
3. Click on the **Storage** tab
4. Click **Create Database**
5. Select **Postgres**
6. Choose a database name (e.g., `inventory-db`)
7. Select a region close to your users
8. Click **Create**

## Step 2: Connect Database to Your Project

1. After creating the database, Vercel will show you the connection details
2. Click **Connect** to link it to your project
3. Vercel will automatically add these environment variables:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`
   - `POSTGRES_USER`
   - `POSTGRES_HOST`
   - `POSTGRES_PASSWORD`
   - `POSTGRES_DATABASE`

## Step 3: Deploy Your Application

1. Push your latest code to your Git repository
2. Vercel will automatically deploy with the new database environment variables
3. Wait for the deployment to complete

## Step 4: Initialize Your Database

1. Go to your deployed application
2. Navigate to `/database` page in your app
3. Click **Initialize Database** to create tables and seed data
4. Click **Test Inventory API** to verify the connection

## Database Schema

The application creates the following tables:

### `inventory_items`
- Stores product information, stock levels, and metadata
- Fields: id, name, sku, category, supplier, unit_price, stock_quantity, etc.

### `inventory_movements`
- Tracks all stock movements (in, out, adjustments)
- Fields: id, item_id, movement_type, quantity, unit_price, etc.

### `suppliers`
- Manages supplier information
- Fields: id, name, contact_person, email, phone, address

### `categories`
- Product categorization
- Fields: id, name, description

## API Endpoints

Once set up, your application will have these API endpoints:

- `GET /api/inventory` - Fetch all inventory items
- `POST /api/inventory` - Add new inventory item
- `GET /api/movements` - Fetch inventory movements
- `POST /api/movements` - Record new movement
- `GET /api/setup` - Initialize and seed database

## Environment Variables

If you need to set up locally, create a `.env.local` file with:

```env
POSTGRES_URL="your_postgres_connection_string"
```

## Troubleshooting

### Database Connection Issues
- Ensure environment variables are set in Vercel
- Check that your project is deployed with the latest code
- Verify the database is running in Vercel dashboard

### API Errors
- Check the browser console for error messages
- Verify the API routes are deployed correctly
- Ensure database tables are created (run `/api/setup`)

### Performance Considerations
- The Vercel Postgres hobby plan has connection limits
- Consider implementing connection pooling for production
- Monitor database usage in Vercel dashboard

## Next Steps

After setup:
1. Test all functionality through the web interface
2. Add more inventory items through the UI
3. Record stock movements
4. Generate reports
5. Consider implementing user authentication
6. Add data validation and error handling
7. Implement real-time updates with webhooks

## Security Notes

- Environment variables are automatically secured by Vercel
- Database connections use SSL by default
- Consider implementing rate limiting for production
- Add input validation for all API endpoints
