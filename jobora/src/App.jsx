import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './lib/store';
import { EASE } from './lib/utils';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import FeaturedJobs from './components/FeaturedJobs';
import Categories from './components/Categories';
import Companies from './components/Companies';
import RemoteSection from './components/RemoteSection';
import CareerAdvice from './components/CareerAdvice';
import EmployerCTA from './components/EmployerCTA';
import Footer from './components/Footer';
import Toast from './components/Toast';
import JobDetailsModal from './components/JobDetailsModal';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';
import ApplyModal from './components/ApplyModal';
import ArticleModal from './components/ArticleModal';
import InfoModal from './components/InfoModal';
import SalaryGuideModal from './components/SalaryGuideModal';
import PostJobModal from './components/PostJobModal';
import JobSeekerDashboard from './dashboards/JobSeekerDashboard';
import EmployerDashboard from './dashboards/EmployerDashboard';

function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <Categories />
      <Companies />
      <RemoteSection />
      <CareerAdvice />
      <EmployerCTA />
    </>
  );
}

function Root() {
  const {
    view,
    jobModalId,
    loginOpen,
    registerOpen,
    applyJobId,
    article,
    info,
    salaryGuideOpen,
    postOpen,
  } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  return (
    <div className="min-h-screen bg-bg font-sans text-ink antialiased">
      <Navbar />
      <MobileMenu />

      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {view === 'home' && <HomePage />}
          {view === 'seeker' && <JobSeekerDashboard />}
          {view === 'employer' && <EmployerDashboard />}
        </motion.main>
      </AnimatePresence>

      <Footer />

      <AnimatePresence>
        {jobModalId && <JobDetailsModal key="job" />}
        {loginOpen && <LoginModal key="login" />}
        {registerOpen !== null && <RegisterModal key="register" />}
        {applyJobId && <ApplyModal key="apply" />}
        {article && <ArticleModal key="article" />}
        {info && <InfoModal key="info" />}
        {salaryGuideOpen && <SalaryGuideModal key="salary" />}
        {postOpen && <PostJobModal key="post" />}
      </AnimatePresence>

      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Root />
    </AppProvider>
  );
}
