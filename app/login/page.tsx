//app/login/page.tsx

'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Mail, Lock } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // FIX UTAMA: HARUS email: email, password: password
    const res = await signIn('credentials', {
      redirect: false,
      email: email,
      password: password,
    });

    if (res?.error) {
      setError('Email atau password salah!');
      console.error('Login gagal:', res.error);
      setLoading(false);
      return;
    }

    // CEK SESSION SETELAH LOGIN BERHASIL
    try {
      const sessionRes = await fetch('/api/auth/session');
      const session = await sessionRes.json();

      if (session?.user?.role === 'admin') {
        router.push('/dashboard/admin');
      } else if (session?.user?.role === 'siswa') {
        router.push('/dashboard/siswa');
      } else if (session?.user?.role === 'guru') {
        router.push('/dashboard/guru');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Gagal ambil session:', err);
      router.push('/dashboard');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-blue-600 py-6 px-8 text-white">
          <div className="flex items-center gap-4">
            <Image
              src="/LogoTB.png"
              alt="Logo"
              width={55}
              height={55}
              className="rounded-full"
            />
            <div>
              <h1 className="text-xl font-bold">HALAMAN LOGIN</h1>
              <p className="text-sm opacity-90">Masuk ke akun BK Starbhak</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="email@sekolah.test"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg"
          >
            MASUK SEKARANG
          </button>

          <p className="text-center text-sm text-gray-600">
            Belum punya akun?{" "}
            <a href="/register" className="font-semibold text-blue-600 hover:underline">
              Daftar disini
            </a>
          </p>

        </form>
      </div>
    </div>
  );
}