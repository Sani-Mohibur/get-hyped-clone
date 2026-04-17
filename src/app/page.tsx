import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Header />

      <main>
        {/* Existing Mobile Hero Section */}
        <section className="h-screen flex flex-col justify-center px-5">
          <h1 className="text-[14vw] leading-[0.9] font-black uppercase tracking-tighter">
            Get Hyped.
            <br />
            Get Noticed.
            <br />
            Get Results.
          </h1>
        </section>

        {/* New Expertises Section */}
        <section id="expertise" className="px-5 py-24 bg-white text-black">
          <h2 className="text-[10vw] font-black uppercase mb-10 tracking-tighter">
            Expertises
          </h2>

          <div className="flex flex-col gap-6">
            <div className="border-t-2 border-black pt-4">
              <h3 className="text-2xl font-bold uppercase">Social Media</h3>
              <p className="mt-2 text-base font-medium">
                Growing communities and managing your social presence
                organically.
              </p>
            </div>

            <div className="border-t-2 border-black pt-4">
              <h3 className="text-2xl font-bold uppercase">Content Creation</h3>
              <p className="mt-2 text-base font-medium">
                Producing high-impact photos and videos that demand attention.
              </p>
            </div>

            <div className="border-t-2 border-black border-b-2 pb-6 pt-4">
              <h3 className="text-2xl font-bold uppercase">Performance Ads</h3>
              <p className="mt-2 text-base font-medium">
                Data-driven ad campaigns designed to maximize your ROI.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
