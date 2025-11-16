import { notFound } from "next/navigation";

async function fetchUserData(userId: string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    if(!res.ok) {
        return null;
    }
    const user = await res.json();
    return user;
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
    const { userId } = await params;
    const user = await fetchUserData(userId);
    if (!user) {
        notFound();
    }
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
            <div>
                <div className="space-y-4">
                    <div>
                        <h2 className="text-2xl font-medium text-black dark:text-zinc-50">
                            {user.name} <span className="text-sm text-gray-500 dark:text-zinc-400">({user.username})</span>
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-zinc-400">ID: {user.id}</p>
                    </div>

                    <div className="space-y-1">
                        <p className="text-lg text-gray-600 dark:text-zinc-400">
                            Email: <a className="text-blue-600 dark:text-blue-400" href={`mailto:${user.email}`}>{user.email}</a>
                        </p>
                        <p className="text-lg text-gray-600 dark:text-zinc-400">
                            Phone: <a className="text-blue-600 dark:text-blue-400" href={`tel:${user.phone}`}>{user.phone}</a>
                        </p>
                        <p className="text-lg text-gray-600 dark:text-zinc-400">
                            Website: <a className="text-blue-600 dark:text-blue-400" href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a>
                        </p>
                    </div>

                    <div className="mt-4 p-4 bg-gray-50 dark:bg-zinc-900 rounded-md">
                        <h3 className="font-semibold text-black dark:text-zinc-50">Address</h3>
                        <p className="text-gray-600 dark:text-zinc-400">{user.address.street}, {user.address.suite}</p>
                        <p className="text-gray-600 dark:text-zinc-400">{user.address.city} {user.address.zipcode}</p>
                        <p className="text-sm text-gray-500 dark:text-zinc-500">Geo: {user.address.geo.lat}, {user.address.geo.lng}</p>
                    </div>

                    <div className="mt-4 p-4 bg-gray-50 dark:bg-zinc-900 rounded-md">
                        <h3 className="font-semibold text-black dark:text-zinc-50">Company</h3>
                        <p className="text-gray-600 dark:text-zinc-400">{user.company.name}</p>
                        <p className="text-sm text-gray-500 dark:text-zinc-500">{user.company.catchPhrase}</p>
                        <p className="text-sm italic text-gray-500 dark:text-zinc-500">{user.company.bs}</p>
                    </div>
                </div>
            </div>
        </main>
    </div>

  );
}
