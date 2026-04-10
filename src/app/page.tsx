import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header showNav={false} />
      <main className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center space-y-8 px-4">
          <h1 className="text-4xl font-bold text-foreground">
            Online Assessment Platform
          </h1>
          <p className="text-muted text-lg max-w-md mx-auto">
            A comprehensive platform for creating and taking online assessments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/employer/login"
              className="px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              Employer Panel
            </Link>
            <Link
              href="/candidate/login"
              className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-colors"
            >
              Candidate Panel
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
