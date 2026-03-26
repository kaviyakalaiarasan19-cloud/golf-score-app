"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
    
  const [score, setScore] = useState("");
  const [scores, setScores] = useState<{ id: string; score: number; charity: boolean }[]>([]);
  const [charity, setCharity] = useState(false);
    const router = useRouter();

  useEffect(() => {
    const fetchScores = async () => {
      const { data } = await supabase
        .from("scores")
        .select("*")
        .order("created_at", { ascending: false });

      setScores(data || []);
    };

    fetchScores(); // ✅ now works
  }, []);

  const addScore = async () => {
    const handleLogout = async () => {
  await supabase.auth.signOut();
  router.push("/login");
};
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;

    if (!user) return;

    await supabase.from("scores").insert({
  user_id: user.id,
  score: Number(score),
  charity: charity,
});

    const { data } = await supabase
      .from("scores")
      .select("*")
      .order("created_at", { ascending: false });

    if (data && data.length > 5) {
      const extra = data.slice(5);

      extra.forEach(async (item) => {
        await supabase.from("scores").delete().eq("id", item.id);
      });
    }

    setScore("");
    // reload scores
    window.location.reload(); // ✅ simple refresh fix
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Dashboard</h1>

      <input
        className="border p-2 mr-2"
        placeholder="Enter score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />
      <label>
  <input
    type="checkbox"
    checked={charity}
    onChange={(e) => setCharity(e.target.checked)}
  />
  Donate to charity ❤️
</label>

      <button
        onClick={addScore}
        className="bg-green-500 text-white px-4 py-2"
      >
        Add Score
      </button>

      <h2 className="mt-6">Last 5 Scores:</h2>

      <ul>
        {scores.slice(0, 5).map((s) => (
           <li key={s.id}>
  {s.score} {s.charity ? "❤️" : ""}
</li>
        ))}
      </ul>
    </div>
  );
}