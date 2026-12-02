import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, GraduationCap, Sparkles } from "lucide-react";
import { DemoDataNotice } from "@/components/DemoLeaderboard";
import { demoProfiles } from "@/lib/demo-profiles";
import { getRankProgress } from "@/lib/rank";

export default async function DemoProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = demoProfiles.find(candidate => candidate.slug === slug);
  if (!profile) notFound();
  const progress = getRankProgress(profile.xp);

  return (
    <main className="page-shell">
      <Link href="/leaderboard?scope=demo" className="demo-back-link"><ArrowLeft size={17} aria-hidden="true" /> Demo leaderboard</Link>
      <div className="demo-profile-page">
        <DemoDataNotice />
        <section className="card demo-profile-card">
          <header className="demo-profile-header">
            <span className="demo-profile-avatar demo-profile-avatar-large" aria-hidden="true">{profile.name.split(" ").map(part => part[0]).join("")}</span>
            <div>
              <p className="demo-profile-eyebrow">Demo profile</p>
              <h1>{profile.name}</h1>
              <p className="demo-profile-school"><GraduationCap size={17} aria-hidden="true" /> {profile.school ?? "School not specified"}</p>
            </div>
          </header>
          <dl className="demo-profile-stats">
            <div><dt>Sample XP</dt><dd>{profile.xp.toLocaleString()}</dd></div>
            <div><dt>Sample level</dt><dd>{Math.floor(profile.xp / 100) + 1}</dd></div>
            <div><dt>Sample rank</dt><dd>{progress.current.name}</dd></div>
          </dl>
          <div className="demo-profile-progress">
            <h2><Sparkles size={18} aria-hidden="true" /> Rank progression preview</h2>
            <p>{progress.next ? `${progress.remaining.toLocaleString()} sample XP until ${progress.next.name}` : "Highest sample rank reached"}</p>
            <progress aria-label="Sample progress toward the next rank" value={progress.percent} max={100}>{progress.percent}%</progress>
          </div>
          <p className="demo-data-footnote">This demonstration profile has no account or activity history. Sample XP cannot be redeemed or included in real usage reports.</p>
        </section>
      </div>
    </main>
  );
}
