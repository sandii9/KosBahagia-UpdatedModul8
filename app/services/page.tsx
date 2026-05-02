import data from "@/data.json";

export default function ServicesPage() {
  return (
    <div className="bg-[#FFF8EC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-[#546B41] mb-4">Pilihan Kamar & Layanan</h1>
          <p className="text-[#546B41]/70">Temukan kenyamanan yang sesuai dengan kebutuhan dan budget kamu.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.services.map((item: any) => (
            <div key={item.id} className="bg-white rounded-[32px] overflow-hidden border border-[#DCCCAC] shadow-sm hover:shadow-xl transition-all group">
              <div className="h-48 bg-[#DCCCAC]/30 relative">
                <div className="absolute top-4 right-4 bg-[#546B41] text-[#FFF8EC] px-4 py-1 rounded-full text-xs font-bold">
                  {item.status}
                </div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#546B41]">{item.title}</h3>
                    <p className="text-xs text-[#99AD7A] font-bold uppercase tracking-wider">{item.type}</p>
                  </div>
                  <p className="text-[#546B41] font-black text-lg">{item.price}</p>
                </div>
                
                <p className="text-sm text-[#546B41]/70 leading-relaxed mb-6">
                  {item.description}
                </p>

                <button 
                  className={`w-full py-3 rounded-xl font-bold transition-colors ${
                    item.status === "Tersedia" 
                    ? "bg-[#546B41] text-[#FFF8EC] hover:bg-[#99AD7A]" 
                    : "bg-[#DCCCAC] text-[#546B41] cursor-not-allowed"
                  }`}
                >
                  {item.status === "Tersedia" ? "Pesan Sekarang" : "Sudah Terisi"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}