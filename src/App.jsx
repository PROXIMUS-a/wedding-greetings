import React, { useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import ganapati from "./assets/ganapati.jpeg";

export default function App() {
  const [lang, setLang] = useState("mr");

  const text = {
    mr: {
      shlok: "विद्यावन्तं यशस्वन्तं लक्ष्मीवन्तं जनं कुरु ।\nरूपं देहि जयं देहि यशो देहि द्विषो जहि॥",
      greeting: (
        <>
          प्रिय <span className="text-red-700 font-semibold">क्षितिजा वालवईकर</span> आणि{" "}
          <span className="text-red-700 font-semibold">कौशल फडते</span>,
        </>
      ),
      message1: (
        <>
          आपल्या दोघांच्या आयुष्यातील या पवित्र आणि मंगल क्षणी,{" "}
          <span className="text-red-700 font-semibold">देवर्ष नाईक</span> आणि संपूर्ण नाईक कुटुंब आपल्या
          मनःपूर्वक हार्दिक शुभेच्छा व्यक्त करीत आहे.
        </>
      ),
      message2:
        "आपल्या नवीन संसाराच्या प्रवासाला प्रेम, समजूतदारपणा, आपुलकी आणि परस्परांचा अढळ विश्वास यांची अखंड साथ लाभो. आपल्या दोघांचे जीवन सौख्य, समृद्धी आणि आनंदाने सदैव उजळून निघो.",
      message3:
        "आपल्या सहजीवनात प्रत्येक दिवस हा नव्या आशा, नव्या आनंद आणि नव्या शुभवर्तमानाने भरलेला असो. देव आपल्या दांपत्याला उत्तम आरोग्य, खुशाल संसार आणि प्रेम प्रदान करो हीच सदिच्छा.",
      footer: "शुभं भवतु",
    },

    en: {
      shlok:
        "Bless thy with knowledge, fame, and prosperity.\nGrant you  beauty, victory, and remove all obstacles.",
      greeting: (
        <>
          Dear <span className="text-red-700 font-semibold">Kshitija Valavaikar</span> and{" "}
          <span className="text-red-700 font-semibold">Kaushal Phadte</span>,
        </>
      ),
      message1: (
        <>
          On this sacred and joyous occasion of your union,{" "}
          <span className="text-red-700 font-semibold">Devarsh Naik</span> and the entire Naik family extend their heartfelt wishes.
        </>
      ),
      message2:
        "May your new journey together be blessed with love, understanding, kindness, and unwavering trust. May your life be filled with peace, prosperity, and happiness.",
      message3:
        "May each day of your married life bring new hopes, new joy, and new blessings. Wishing you good health, harmony, and everlasting love.",
      footer: "Best Wishes",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-amber-900 flex items-center justify-center p-4 sm:p-8">
      <div className="max-w-4xl w-full bg-white rounded-lg shadow-2xl overflow-hidden relative">

        {/* Language Toggle Button */}
        <button
          onClick={() => setLang(lang === "mr" ? "en" : "mr")}
          className="absolute top-4 right-4 bg-red-700 text-white px-4 py-1 rounded-md text-sm shadow hover:bg-red-800"
        >
          {lang === "mr" ? "English" : "मराठी"}
        </button>

        {/* Top Border */}
        <div className="h-3 bg-gradient-to-r from-red-600 via-amber-500 to-red-600"></div>

        {/* Elephants */}
        <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 py-3 border-b-2 border-amber-400">
          <div className="flex justify-around items-center px-8">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="text-amber-600 text-xl sm:text-2xl">🐘</div>
            ))}
          </div>
        </div>

        {/* Ganapati Section */}
        <div className="relative bg-gradient-to-b from-red-50 to-white pt-8 pb-6">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-red-100/50 to-transparent"></div>

          <div className="relative flex flex-col items-center">
            <div className="w-40 h-40 flex items-center justify-center mb-4">
              <ImageWithFallback
                src={ganapati}
                fallback={ganapati}
                alt="Ganapati"
                className="w-full h-full object-contain drop-shadow-2xl rounded-xl"
              />
            </div>

            <div className="text-red-700 text-4xl mb-3">ॐ</div>

            <div className="text-center px-6 py-4 bg-gradient-to-r from-transparent via-amber-50 to-transparent w-full max-w-2xl">
              <p className="text-red-800 leading-relaxed whitespace-pre-line" style={{ fontSize: "1.1rem" }}>
                {text[lang].shlok}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center py-4 bg-white">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-400 to-amber-600"></div>
          <div className="px-4 text-amber-600 text-2xl">✦</div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-amber-400 to-amber-600"></div>
        </div>

        {/* Main Message */}
        <div className="px-8 sm:px-12 py-8 bg-gradient-to-b from-white via-amber-50/30 to-white">
          <div className="space-y-6">

            <p className="text-red-900 leading-loose text-lg">{text[lang].greeting}</p>
            <p className="text-gray-800 leading-loose">{text[lang].message1}</p>

            <div className="pl-4 border-l-4 border-amber-500 space-y-4 py-2">
              <p className="text-gray-800 leading-loose">{text[lang].message2}</p>
              <p className="text-gray-800 leading-loose">{text[lang].message3}</p>
            </div>

            <div className="text-center pt-4">
              <p className="text-red-800 text-xl font-semibold">{text[lang].footer}</p>
            </div>
          </div>
        </div>

        {/* Bottom Decorations */}
        <div className="relative bg-gradient-to-b from-white to-red-50 py-6">
          <div className="absolute bottom-4 left-4 w-16 h-16 border-l-4 border-b-4 border-amber-500 rounded-bl-2xl"></div>
          <div className="absolute bottom-4 right-4 w-16 h-16 border-r-4 border-b-4 border-amber-500 rounded-br-2xl"></div>

          <div className="flex justify-center items-center gap-3 text-red-700 text-xl">
            <span>❁</span>
            <span className="text-amber-600">✦</span>
            <span>❁</span>
            <span className="text-amber-600">✦</span>
            <span>❁</span>
          </div>
        </div>

        {/* Bottom Elephant Row */}
        <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 py-3 border-t-2 border-amber-400">
          <div className="flex justify-around items-center px-8">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="text-amber-600 text-xl sm:text-2xl">🐘</div>
            ))}
          </div>
        </div>

        <div className="h-3 bg-gradient-to-r from-red-600 via-amber-500 to-red-600"></div>
      </div>
    </div>
  );
}
