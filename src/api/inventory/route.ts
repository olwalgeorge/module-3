import { getInventoryItems, addInventoryItem } from '../../lib/database';

export async function GET() {
  try {
    const items = await getInventoryItems();
    return Response.json(items);
  } catch (error) {
    console.error('Error fetching inventory items:', error);
    return Response.json({ 
      error: 'Failed to fetch inventory items',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const item = await addInventoryItem(body);
    return Response.json(item, { status: 201 });
  } catch (error) {
    console.error('Error adding inventory item:', error);
    return Response.json({ 
      error: 'Failed to add inventory item',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
