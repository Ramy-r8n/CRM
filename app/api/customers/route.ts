import dbConnect from '@/lib/mongodb';
import Customer from '@/models/Customer';

export async function GET() {
  await dbConnect();

  try {
    const customers = await Customer.find({}).sort({ createdAt: -1 });
    return Response.json(customers);
  } catch (error) {
    return Response.json({ error: 'Failed to fetch customers' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  await dbConnect();

  try {
    const body = await request.json();
    const customer = new Customer(body);
    await customer.save();
    return Response.json(customer, { status: 201 });
  } catch (error) {
    return Response.json({ error: 'Failed to create customer' }, { status: 500 });
  }
}