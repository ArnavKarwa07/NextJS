import Link from "next/link";

export default async function Users() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await res.json();
    console.log(users[0]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Users
        </h1>
        <ul>
            {users.map((user: { id: number; name: string }) => (
                <Link href={`/users/${user.id}`} key={user.id}><li>{user.name}</li></Link>
            ))}
        </ul>
      </main>
    </div>
  );
}
