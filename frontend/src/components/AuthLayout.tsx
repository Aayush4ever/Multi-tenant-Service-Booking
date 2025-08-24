import React from "react";

export default function AuthLayout({ title, children }: { title: string; children: React.ReactNode; }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                SB
              </div>
              <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>
            </div>
            {children}
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          By continuing you agree to our{" "}
          <a className="text-indigo-600 hover:underline">Terms</a>
        </p>
      </div>
    </div>
  );
}