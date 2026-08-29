import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { CANDIDATES, JOBS, SEED_APPLICATIONS, SEED_POSTED_JOBS } from './data';
import { scrollToId } from './utils';

const AppCtx = createContext(null);

const read = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

const EMPTY_FILTERS = {
  keyword: '',
  location: '',
  category: '',
  type: '',
  remote: '',
  salary: '',
  experience: '',
};

export const SALARY_BANDS = {
  lt4: [0, 4],
  '4-8': [4, 8],
  '8-12': [8, 12],
  gt12: [12, Infinity],
};

const DEFAULT_EMPLOYER_PROFILE = {
  company: 'Studio Foundry',
  industry: 'SaaS',
  size: '11–50',
  website: 'studiofoundry.io',
  about: '',
};

export function AppProvider({ children }) {
  // ---------- persisted user state ----------
  const [user, setUser] = useState(() => read('jobora_user', null));
  const [saved, setSaved] = useState(() => read('jobora_saved', []));
  const [applied, setApplied] = useState(() => read('jobora_applied', []));
  const [profile, setProfile] = useState(() => read('jobora_profile', {}));
  const [employerProfile, setEmployerProfile] = useState(() =>
    read('jobora_employer', DEFAULT_EMPLOYER_PROFILE),
  );

  // ---------- app data ----------
  const [jobs, setJobs] = useState(JOBS);
  const [postedJobs, setPostedJobs] = useState(SEED_POSTED_JOBS);
  const [applications, setApplications] = useState(SEED_APPLICATIONS);

  // ---------- UI state ----------
  const [toasts, setToasts] = useState([]);
  const [view, setView] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const [jobModalId, setJobModalId] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(null); // null | 'seeker' | 'employer'
  const [applyJobId, setApplyJobId] = useState(null);
  const [postOpen, setPostOpen] = useState(false);
  const [article, setArticle] = useState(null);
  const [info, setInfo] = useState(null); // 'about' | 'privacy' | 'terms' | 'pricing' | 'contact'
  const [salaryGuideOpen, setSalaryGuideOpen] = useState(false);

  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [searching, setSearching] = useState(false);
  const searchTimer = useRef(null);

  // ---------- persistence ----------
  useEffect(() => {
    localStorage.setItem('jobora_user', JSON.stringify(user));
  }, [user]);
  useEffect(() => {
    localStorage.setItem('jobora_saved', JSON.stringify(saved));
  }, [saved]);
  useEffect(() => {
    localStorage.setItem('jobora_applied', JSON.stringify(applied));
  }, [applied]);
  useEffect(() => {
    localStorage.setItem('jobora_profile', JSON.stringify(profile));
  }, [profile]);
  useEffect(() => {
    localStorage.setItem('jobora_employer', JSON.stringify(employerProfile));
  }, [employerProfile]);

  // ---------- toasts ----------
  const toast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((list) => [...list, { id, message, type }]);
    setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  // ---------- auth ----------
  const login = useCallback(
    (data) => {
      setUser({ ...data, email: data.email.toLowerCase() });
    },
    [],
  );
  const register = useCallback((data) => {
    setUser({ ...data, email: data.email.toLowerCase() });
  }, []);
  const logout = useCallback(() => {
    setUser(null);
    setView('home');
  }, []);

  // ---------- jobs ----------
  const toggleSave = useCallback(
    (id) => {
      const already = saved.includes(id);
      setSaved((list) =>
        already ? list.filter((x) => x !== id) : [...list, id],
      );
      toast(already ? 'Removed from saved jobs' : 'Saved to your list');
    },
    [saved, toast],
  );
  const isSaved = useCallback((id) => saved.includes(id), [saved]);

  const submitApplication = useCallback(
    (jobId) => {
      const job = jobs.find((j) => j.id === jobId);
      setApplied((list) => [
        ...list.filter((a) => a.jobId !== jobId),
        { jobId, date: new Date().toISOString(), status: 'Applied' },
      ]);
      toast(`Application submitted to ${job?.company ?? 'the company'}`);
    },
    [jobs, toast],
  );
  const isApplied = useCallback(
    (id) => applied.some((a) => a.jobId === id),
    [applied],
  );

  const postJob = useCallback(
    (data) => {
      const job = {
        id: `e${Date.now()}`,
        applicants: 0,
        views: 0,
        status: 'Active',
        postedDays: 0,
        ...data,
      };
      setPostedJobs((list) => [job, ...list]);
      toast('Your job is live on JOBORA');
    },
    [toast],
  );
  const deleteJob = useCallback(
    (id) => {
      setPostedJobs((list) => list.filter((j) => j.id !== id));
      toast('Job removed', 'info');
    },
    [toast],
  );
  const updateApplicationStatus = useCallback(
    (id, status) => {
      setApplications((list) =>
        list.map((a) => (a.id === id ? { ...a, status } : a)),
      );
      toast(`Candidate moved to ${status}`, 'info');
    },
    [toast],
  );
  const shortlistCandidate = useCallback(
    (id) => {
      toast(`Candidate shortlisted`);
    },
    [toast],
  );

  // ---------- search & filtering ----------
  const runSearchDelay = useCallback(() => {
    setSearching(true);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => setSearching(false), 380);
  }, []);

  const setFilter = useCallback(
    (key, value) => {
      setFilters((f) => ({ ...f, [key]: value }));
      runSearchDelay();
    },
    [runSearchDelay],
  );

  const resetFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    runSearchDelay();
  }, [runSearchDelay]);

  const hasActiveFilters = useMemo(
    () => Object.values(filters).some((v) => v !== ''),
    [filters],
  );

  const filteredJobs = useMemo(() => {
    const kw = filters.keyword.trim().toLowerCase();
    const loc = filters.location.trim().toLowerCase();
    return jobs
      .filter((job) => {
        if (
          kw &&
          !`${job.title} ${job.company} ${job.category} ${job.skills.join(' ')}`
            .toLowerCase()
            .includes(kw)
        )
          return false;
        if (loc && !job.location.toLowerCase().includes(loc)) return false;
        if (filters.category && job.category !== filters.category) return false;
        if (filters.type && job.type !== filters.type) return false;
        if (filters.remote && job.remote !== filters.remote) return false;
        if (filters.experience && job.experience !== filters.experience)
          return false;
        if (filters.salary) {
          const [lo, hi] = SALARY_BANDS[filters.salary];
          if (job.salaryMax < lo || job.salaryMin > hi) return false;
        }
        return true;
      })
      .sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) || a.postedDays - b.postedDays,
      );
  }, [jobs, filters]);

  // ---------- navigation ----------
  const goToSection = useCallback(
    (id) => {
      if (view !== 'home') {
        setView('home');
        setTimeout(() => scrollToId(id), 420);
      } else {
        scrollToId(id);
      }
    },
    [view],
  );

  // ---------- modal actions ----------
  const openJob = useCallback((id) => setJobModalId(id), []);
  const closeJob = useCallback(() => setJobModalId(null), []);
  const openLogin = useCallback(() => setLoginOpen(true), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const openRegister = useCallback((type = 'seeker') => setRegisterOpen(type), []);
  const closeRegister = useCallback(() => setRegisterOpen(null), []);
  const openApply = useCallback((id) => setApplyJobId(id), []);
  const closeApply = useCallback(() => setApplyJobId(null), []);
  const openPost = useCallback(() => setPostOpen(true), []);
  const closePost = useCallback(() => setPostOpen(false), []);
  const openArticle = useCallback((a) => setArticle(a), []);
  const closeArticle = useCallback(() => setArticle(null), []);
  const openInfo = useCallback((key) => setInfo(key), []);
  const closeInfo = useCallback(() => setInfo(null), []);
  const openSalaryGuide = useCallback(() => setSalaryGuideOpen(true), []);
  const closeSalaryGuide = useCallback(() => setSalaryGuideOpen(false), []);

  const value = {
    // data
    jobs,
    postedJobs,
    applications,
    candidates: CANDIDATES,
    // auth
    user,
    login,
    register,
    logout,
    profile,
    setProfile,
    employerProfile,
    setEmployerProfile,
    // saved / applied
    saved,
    toggleSave,
    isSaved,
    applied,
    submitApplication,
    isApplied,
    // employer
    postJob,
    deleteJob,
    updateApplicationStatus,
    shortlistCandidate,
    // search
    filters,
    setFilter,
    resetFilters,
    hasActiveFilters,
    filteredJobs,
    searching,
    // nav & ui
    view,
    setView,
    goToSection,
    menuOpen,
    setMenuOpen,
    // modals
    jobModalId,
    openJob,
    closeJob,
    loginOpen,
    openLogin,
    closeLogin,
    registerOpen,
    openRegister,
    closeRegister,
    applyJobId,
    openApply,
    closeApply,
    postOpen,
    openPost,
    closePost,
    article,
    openArticle,
    closeArticle,
    info,
    openInfo,
    closeInfo,
    salaryGuideOpen,
    openSalaryGuide,
    closeSalaryGuide,
    // toasts
    toasts,
    toast,
  };

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
