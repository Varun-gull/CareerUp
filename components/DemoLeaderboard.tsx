import Link from "next/link";
import { Crown, FlaskConical, Trophy } from "lucide-react";
import { demoDataNotice, demoProfiles } from "@/lib/demo-profiles";
import { getRank } from "@/lib/rank";

export function DemoDataNotice() {
  return (
    <aside className="demo-data-notice" aria-label="Demo data disclosure">
      <FlaskConical size={23} aria-hidden="true" />
      <div>
        <h2>Demo data</h2>
        <p>{demoDataNotice}</p>
      </div>
    </aside>
  );
}

export function DemoLeaderboard() {
  const sorted = [...demoProfiles].sort((a, b) => b.xp - a.xp);

  return (
    <div className="demo-leaderboard">
      <DemoDataNotice />
      <section className="leaderboard-surface card overflow-hidden" aria-label="Demo leaderboard">
        <div className="leader-highlights">
          {sorted.slice(0, 3).map((profile, index) => (
            <article className="leader-highlight" data-place={index + 1} key={profile.slug}>
              <div className="leader-highlight-label">
                <span>{index === 0 ? <Crown size={15} aria-hidden="true" /> : <Trophy size={15} aria-hidden="true" />} #{index + 1}</span>
                <span>{getRank(profile.xp).name.toUpperCase()}</span>
              </div>
              <div className="leader-highlight-person">
                <span className="demo-profile-avatar" aria-hidden="true">{profile.name.split(" ").map(part => part[0]).join("")}</span>
                <Link className="demo-profile-name" href={`/leaderboard/demo/${profile.slug}`}>{profile.name}</Link>
              </div>
              <p className="leader-highlight-xp">{profile.xp.toLocaleString()} <span>sample XP</span></p>
            </article>
          ))}
        </div>
        <div className="demo-leaderboard-heading">
          <h2>Demo participants</h2>
          <span>{sorted.length} sample profiles</span>
        </div>
        <div className="demo-leaderboard-scroll">
          <table className="demo-leaderboard-table">
            <caption className="sr-only">Simulated leaderboard rankings and sample XP for a class demonstration</caption>
            <thead><tr><th scope="col">Rank</th><th scope="col">Student</th><th scope="col">Sample rank</th><th scope="col">Sample XP</th></tr></thead>
            <tbody>
              {sorted.map((profile, index) => (
                <tr key={profile.slug}>
                  <td className="demo-rank-number">{String(index + 1).padStart(2, "0")}</td>
                  <td>
                    <Link className="demo-profile-name" href={`/leaderboard/demo/${profile.slug}`}>{profile.name}</Link>
                    <p className="demo-profile-school">{profile.school ?? "School not specified"}</p>
                  </td>
                  <td className="demo-rank-title">{getRank(profile.xp).name}</td>
                  <td className="demo-xp">{profile.xp.toLocaleString()}<span className="demo-mobile-xp-label"> sample XP</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <p className="demo-data-footnote">Demo profiles have no login, messages, applications or spendable points. Real rankings remain in All users.</p>
    </div>
  );
}
