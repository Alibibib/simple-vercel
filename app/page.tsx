export default function Home() {
  const name = "Мухаметкали Алиби";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="bg-indigo-500 text-white text-2xl font-semibold text-center py-4 px-6 rounded-lg">
          {name}
        </div>
      </div>
    </main>
  );
}