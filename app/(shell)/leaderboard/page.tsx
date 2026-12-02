import { PageHero } from "@/components/PageHero";
import { GroupLeaderboardTable } from "@/components/GroupLeaderboardTable";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { DemoLeaderboard } from "@/components/DemoLeaderboard";
import { getCurrentUser, getFriendLeaderboard, getGroupLeaderboard, getLeaderboard } from "@/lib/data";

export default async function LeaderboardPage({ searchParams: searchParamsInput }: { searchParams?: Promise<{ scope?: string }> }) {
  const searchParams = await searchParamsInput;
  const scope = searchParams?.scope === "demo" ? "demo" : searchParams?.scope === "friends" ? "friends" : searchParams?.scope === "groups" ? "groups" : "global";
  const [leaderboard, groupLeaderboard, user] = await Promise.all([
    scope === "friends" ? getFriendLeaderboard() : scope === "groups" || scope === "demo" ? Promise.resolve([]) : getLeaderboard(),
    scope === "groups" ? getGroupLeaderboard() : Promise.resolve([]),
    getCurrentUser()
  ]);

  return (
    <>
      <main className="page-shell">
        <PageHero
          compact
          eyebrow="Friendly competition"
          title={scope === "demo" ? "Demo leaderboard" : "Leaderboard"}
          description={scope === "demo" ? "Preview CareerUp rankings with simulated profiles and sample XP." : "Compare XP with friends and stay accountable during recruiting season."}
          tabs={[
            { label: "All users", href: "/leaderboard", active: scope === "global" },
            { label: "Friends", href: "/leaderboard?scope=friends", active: scope === "friends" },
            { label: "Groups", href: "/leaderboard?scope=groups", active: scope === "groups" },
            { label: "Demo data", href: "/leaderboard?scope=demo", active: scope === "demo" }
          ]}
        />
        <section className="mt-6">
          {scope === "demo" ? <DemoLeaderboard /> : scope === "groups" ? (
            <GroupLeaderboardTable groups={groupLeaderboard} />
          ) : (
            <LeaderboardTable users={leaderboard} currentUserId={user?.id} emptyMode={scope} />
          )}
        </section>
      </main>
    </>
  );
}
