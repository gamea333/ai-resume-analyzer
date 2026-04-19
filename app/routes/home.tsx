import ResumeCard from "~/components/ResumeCard";
import {resumes} from "../../constants";
import Navbar from "~/components/navbar";
import {usePuterStore} from "~/lib/puter";
import {useLocation, useNavigate} from "react-router";
import {useEffect} from "react";

export default function Home(): React.ReactElement {
    const { auth} = usePuterStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (!auth.isAuthenticated)
            navigate('/auth?next=/');
        }
        , [auth.isAuthenticated]);

  return (
      <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
        <Navbar/>

        <section className="main-section px-4 py-10">
          <div className="page-heading text-center mb-10 py-16">
            <h1 className="text-4xl font-bold">
              Track Your Resume and Applications
            </h1>
            <h2 className="text-gray-500 mt-2">
              Review Your Resume and check AI powered feedbacks
            </h2>
          </div>

          {/* 🔥 FIXED GRID */}
          {resumes.length > 0 && (
              <div className="resumes-section max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {resumes.map((resume) => (
                    <ResumeCard key={resume.id} resume={resume} />
                ))}
              </div>
          )}
        </section>
      </main>
  );
}