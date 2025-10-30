import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { NEXT_AUTH } from '../api/auth/[...nextauth]/route';

export default async function AdminDashboard() {
  const session = await getServerSession(NEXT_AUTH);

  if (!session || session.user?.role !== 'admin') {
    redirect('/signin');
  }

  console.log(session.user); // Submission requirement

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p className="mt-4">Welcome to the admin dashboard!</p>
    </div>
  );
}