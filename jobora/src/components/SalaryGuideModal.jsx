import { useMemo } from 'react';
import { useApp } from '../lib/store';
import { CATEGORIES } from '../lib/data';
import Modal from './Modal';

export default function SalaryGuideModal() {
  const { closeSalaryGuide, jobs } = useApp();

  const rows = useMemo(
    () =>
      CATEGORIES.map((category) => {
        const list = jobs.filter((job) => job.category === category.name);
        if (list.length === 0) return null;
        const low = Math.min(...list.map((j) => j.salaryMin));
        const high = Math.max(...list.map((j) => j.salaryMax));
        const avg =
          list.reduce((sum, j) => sum + (j.salaryMin + j.salaryMax) / 2, 0) /
          list.length;
        return { name: category.name, low, high, avg };
      }).filter(Boolean),
    [jobs],
  );

  return (
    <Modal onClose={closeSalaryGuide} label="Salary guide" wide>
      <div className="p-6 md:p-10">
        <h2 className="text-3xl font-medium tracking-tight">Salary Guide</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          Monthly salary ranges by career path, compiled from roles currently
          listed on JOBORA.
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[480px] text-left">
            <thead>
              <tr className="border-b border-white/10 bg-surface text-[11px] uppercase tracking-[0.18em] text-subtle">
                <th scope="col" className="px-5 py-4 font-semibold">
                  Career path
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Range
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Average
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.name}
                  className={`text-[15px] ${
                    i % 2 === 0 ? 'bg-transparent' : 'bg-surface/50'
                  }`}
                >
                  <td className="px-5 py-3.5 font-medium text-white">
                    {row.name}
                  </td>
                  <td className="px-5 py-3.5 text-muted">
                    ${row.low}K – ${row.high}K / month
                  </td>
                  <td className="px-5 py-3.5 text-muted">
                    ${row.avg.toFixed(1)}K / month
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs text-subtle">
          Figures are indicative and updated as new roles are posted.
        </p>
      </div>
    </Modal>
  );
}
