import React from "react";

const CallSection = ({ t, navigate }) => {
  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2000&q=80')",
        }}
      ></div>

      <div className="absolute inset-0 bg-[#0A0A0A]/70"></div>

      <div className="relative z-10 w-full max-w-[1280px] px-4 lg:px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <div className="flex flex-col justify-center mt-auto">
            <div className="bg-white rounded-lg p-6 max-w-xl mx-auto lg:mx-0 shadow-lg">
              <h2 className="text-center text-[23px] font-bold text-[#C9A84C]">
                {t.call.introTitle}
              </h2>

              <p className="text-center mt-3 font-['Montserrat'] text-gray-500 leading-6">
                {t.call.introText}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-7 shadow-xl max-w-lg w-full mx-auto">
            <h2 className="text-center text-[26px] font-bold text-[#C9A84C] mb-6">
              {t.call.formTitle}
            </h2>

            <form className="space-y-4 text-[#C9A84C]" action="backend.php" method="POST" style={{fontFamily: 'Montserrat'}}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 " style={{fontFamily: 'Montserrat !important'}}>
                <Input required label={t.call.fields.fullName} placeholder={t.call.fields.placeholderFullName} />
                <Input required label={t.call.fields.email} placeholder={t.call.fields.placeholderEmail} />
                <Input required label={t.call.fields.phone} placeholder={t.call.fields.placeholderPhone} />
                <Input required label={t.call.fields.clubName} placeholder={t.call.fields.placeholderClubName} />

                <div>
                  <label className="text-sm text-[#C9A84C]">{t.call.fields.date}</label>
                  <input
                    type="date" required
                    className="mt-2 w-full border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#C9A84C]"
                  />
                </div>

                <div>
                  <label className="text-sm text-[#C9A84C]">{t.call.fields.timeSlot}</label>
                  <select required className="mt-2 w-full border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#C9A84C]">
                    <option>{t.call.fields.selectDateFirst}</option>
                  </select>
                </div>
              </div>

              <div>
                <label required className="text-sm text-[#C9A84C]">{t.call.fields.otherInfo}</label>
                <textarea
                  rows="4"
                  placeholder={t.call.fields.placeholderOtherInfo}
                  className="mt-2 w-full border border-gray-200 rounded-md px-4 py-3 text-sm resize-none outline-none focus:ring-1 focus:ring-[#C9A84C]"
                />
              </div>

              <button className="w-full bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#0A0A0A] font-semibold py-3 rounded-md transition">
                {t.call.button}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Input = ({ label, placeholder }) => {
  return (
    <div>
      <label className="text-sm text-[#C9A84C]">{label}</label>
      <input
        placeholder={placeholder}
        className="mt-2 w-full border border-gray-200 rounded-md px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#C9A84C]"
      />
    </div>
  );
};

export default CallSection;
