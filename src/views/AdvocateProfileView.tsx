import { Link, useParams } from 'react-router-dom';
import { advocates } from '../data/advocates';

export function AdvocateProfileView() {
  const { slug } = useParams();
  const advocate = advocates.find(entry => entry.slug === slug);
  if (!advocate) {
    return <div className="mx-auto w-full max-w-3xl px-5 py-12"><h1 className="text-3xl font-semibold">Profile not found</h1><Link to="/about" className="mt-4 inline-block underline">About the chambers</Link></div>;
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <Link to="/about" className="text-sm font-semibold text-slate-700 underline underline-offset-4">About the chambers</Link>
      <article className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <header className="bg-slate-950 px-6 py-8 text-white sm:px-9">
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">{advocate.name}</h1>
          <p className="mt-2 text-slate-200">Advocate at Bhardwaj &amp; Singh Associates</p>
          {advocate.chambersLocation && (
            <p className="mt-1 text-sm text-slate-300">Chambers in {advocate.chambersLocation}</p>
          )}
        </header>
        <dl className="divide-y divide-slate-200 px-6 sm:px-9">
          <div className="py-5">
            <dt className="font-semibold">Qualifications</dt>
            <dd className="mt-1 leading-7 text-slate-700">{advocate.qualifications}</dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold">Enrolment</dt>
            <dd className="mt-1 leading-7 text-slate-700">{advocate.enrolment}</dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold">Bar association memberships</dt>
            <dd className="mt-1">
              <ul className="space-y-1 leading-7 text-slate-700">
                {advocate.memberships.map(membership => <li key={membership}>{membership}</li>)}
              </ul>
            </dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold">Areas of practice</dt>
            <dd className="mt-1 leading-7 text-slate-700">{advocate.practice}</dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
