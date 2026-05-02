import React from "react";

const teams = [
  { id: "1", name: "Azriel", role: "Developer" },
  { id: "2", name: "Fameliya", role: "Designer" }
];

export default async function TeamDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const member = teams.find((t) => t.id === id);

  if (!member) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-[#546B41] font-bold bg-[#DCCCAC] p-6 rounded-2xl">
          ⚠️ Anggota tidak ditemukan
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FFF8EC]">
      <div className="max-w-xl mx-auto p-10 bg-white rounded-[40px] text-center border-2 border-[#DCCCAC] shadow-xl transform hover:scale-105 transition-transform">
        <div className="w-24 h-24 bg-[#99AD7A] rounded-full mx-auto mb-6 flex items-center justify-center text-[#FFF8EC] text-3xl font-black">
          {member.name.charAt(0)}
        </div>
        <h2 className="text-4xl font-black text-[#546B41] mb-2">{member.name}</h2>
        <p className="text-[#99AD7A] font-bold uppercase tracking-widest text-sm">{member.role}</p>
        <div className="mt-8 pt-8 border-t border-[#DCCCAC]/30">
          <p className="text-[#546B41]/60 text-sm">Bagian dari Tim Inti Kos Bahagia</p>
        </div>
      </div>
    </div>
  );
}