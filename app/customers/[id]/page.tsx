import Link from 'next/link';
import { ArrowLeft, Edit, Mail, Phone, Building } from 'lucide-react';

const customers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    company: 'Acme Corp',
    status: 'active',
    address: '123 Main St, City, State 12345',
    notes: 'Valued customer since 2020.',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1 234 567 8901',
    company: 'Tech Solutions',
    status: 'active',
    address: '456 Oak Ave, City, State 12346',
    notes: 'Interested in our premium services.',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    phone: '+1 234 567 8902',
    company: 'Global Inc',
    status: 'inactive',
    address: '789 Pine Rd, City, State 12347',
    notes: 'Contact for reactivation.',
  },
];

interface CustomerDetailsProps {
  params: { id: string };
}

export default function CustomerDetails({ params }: CustomerDetailsProps) {
  const customer = customers.find(c => c.id === parseInt(params.id));

  if (!customer) {
    return <div className="p-8">Customer not found</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <Link
          href="/customers"
          className="flex items-center text-indigo-600 hover:text-indigo-800 mb-4"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Customers
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{customer.name}</h1>
            <p className="text-gray-600">{customer.company}</p>
          </div>
          <div className="flex space-x-2">
            <Link
              href={`/customers/${customer.id}/edit`}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center"
            >
              <Edit className="h-5 w-5 mr-2" />
              Edit
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-sm font-medium">{customer.email}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="text-sm font-medium">{customer.phone}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Building className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Company</p>
                <p className="text-sm font-medium">{customer.company}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Details</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-1 ${
                customer.status === 'active'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {customer.status}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Address</p>
              <p className="text-sm font-medium">{customer.address}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Notes</h2>
        <p className="text-gray-700">{customer.notes}</p>
      </div>
    </div>
  );
}