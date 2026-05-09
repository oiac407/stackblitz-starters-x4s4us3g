export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">
        My Netflix Demo
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-zinc-900 p-4 rounded-xl">
          <video controls className="rounded-lg mb-4">
            <source
              src="https://lkmofewpbsqlontoqhep.supabase.co/storage/v1/object/public/videos/dd6fd4d6-cca9-41a3-809a-b5f5dcc674e3.MP4"
              type="video/mp4"
            />
          </video>

          <h2 className="text-2xl font-semibold">
            Folge 1
          </h2>

          <p className="text-zinc-400">
            Demo Folge
          </p>
        </div>

      </div>
    </main>
  );
}