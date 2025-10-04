import { initializeDatabase, seedDatabase } from '../../lib/database';

export async function GET() {
  try {
    // Initialize database tables
    const initResult = await initializeDatabase();
    if (!initResult.success) {
      return Response.json({ error: 'Failed to initialize database', details: initResult.error }, { status: 500 });
    }

    // Seed database with sample data
    const seedResult = await seedDatabase();
    if (!seedResult.success) {
      return Response.json({ error: 'Failed to seed database', details: seedResult.error }, { status: 500 });
    }

    return Response.json({ 
      message: 'Database initialized and seeded successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Database setup error:', error);
    return Response.json({ 
      error: 'Database setup failed', 
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
