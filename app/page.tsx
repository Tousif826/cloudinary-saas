import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
        <div className="flex min-h-screen flex-col items-center justify-center py-2">
          <h1 className="text-4xl font-bold mb-8">Welcome to the Cloudinary SaaS App!</h1>
          <p className="text-lg mb-4">Explore the features using the sidebar.</p>
          <Link href="/home">
          <button className="btn btn-primary">
            Go to Home
          </button>
          </Link>
        </div>
  );
}
