import { getInventoryMovements, recordMovement } from '../../lib/database';

export async function GET() {
  try {
    const movements = await getInventoryMovements();
    return Response.json(movements);
  } catch (error) {
    console.error('Error fetching inventory movements:', error);
    return Response.json({ 
      error: 'Failed to fetch inventory movements',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const movement = await recordMovement(body);
    return Response.json(movement, { status: 201 });
  } catch (error) {
    console.error('Error recording movement:', error);
    return Response.json({ 
      error: 'Failed to record movement',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
