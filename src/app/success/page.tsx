import { CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 pt-24 pb-20">
        <div className="text-center max-w-md">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">You&apos;re in!</h1>
          <p className="text-muted text-lg mb-8 leading-relaxed">
            Your WEBKNIGHT Pro subscription is active. Check your email for
            login details and start building your website.
          </p>
          <a
            href="/"
            className="inline-block bg-accent text-white font-medium px-8 py-3 rounded-full hover:bg-accent-dark transition-colors"
          >
            Back to Home
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
