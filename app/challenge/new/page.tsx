'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { startChallenge } from '@/lib/api';

const THEMES = [
  { label: '健康', icon: '💊', color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: '#34d399' },
  { label: 'お金', icon: '🪙', color: '#f0c040', bg: 'rgba(240,192,64,0.1)', border: '#f0c040' },
  { label: '夢', icon: '🔮', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: '#a78bfa' },
  { label: 'キャリア', icon: '📜', color: '#7dd3fc', bg: 'rgba(125,211,252,0.1)', border: '#7dd3fc' },
  { label: '人間関係', icon: '🫂', color: '#fda4af', bg: 'rgba(253,164,175,0.1)', border: '#fda4af' },
  { label: 'その他', icon: '🧪', color: '#94a3b8', bg: 'rgba(148,163,184,0.1)', border: '#94a3b8' },
];

function NewChallengeForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const showProgress = searchParams.get('progress') === '1';
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedThemeData = THEMES.find(t => t.label === selectedTheme);
  const canStart = goal.trim().length > 0;

  async function handleStart() {
    if (!canStart) return;
    setLoading(true);
    try {
      const challenge = await startChallenge(selectedTheme ?? undefined, goal.trim());
      localStorage.setItem('onboarding_done', '1');
      router.push(`/challenge/${challenge.id}`);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  }

  return (
    <div style={{ paddingTop: 40 }}>
      <style>{`
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .theme-btn:hover { transform:translateY(-2px); }
        .start-btn:hover { transform:translateY(-2px); }
      `}</style>

      <div style={{ textAlign: 'center', marginBottom: showProgress ? 16 : 28, animation: 'fadeUp 0.4s ease' }}>
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 24, color: '#cc0000' }}>
          悪魔ダッタ
        </div>
      </div>

      {showProgress && (
        <div style={{ marginBottom: 28, animation: 'fadeUp 0.45s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: '#cc0000' }}>STEP 2 / 2</span>
            <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700 }}>習慣の設定</span>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '100%', background: '#cc0000', borderRadius: 100, transition: 'width 0.4s ease' }} />
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: 28, animation: 'fadeUp 0.5s ease' }}>
        <img src="https://hgdwzaqujzjrozcryprg.supabase.co/storage/v1/object/public/post-images/characters/akuma.png" alt="" style={{ width: 80, height: 80, objectFit: 'contain', marginBottom: 12 }} />
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 18, color: '#111111', marginBottom: 8 }}>
          習慣を設定しろ
        </div>
        <p style={{ fontSize: 13, color: '#888888', lineHeight: 1.8, margin: 0, fontFamily: 'Share Tech Mono, monospace' }}>
          7日間。それだけだ。
        </p>
      </div>

      {/* リアプレイ猿の予告バナー */}
      <div style={{ background: '#ffffff', border: '1px solid #cccccc', borderRadius: 0, padding: '12px 16px', marginBottom: 20, animation: 'fadeUp 0.55s ease', display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="https://hgdwzaqujzjrozcryprg.supabase.co/storage/v1/object/public/post-images/characters/sakana.png" alt="" style={{ width: 40, height: 40, objectFit: 'contain', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: '#cc0000', fontFamily: 'Share Tech Mono, monospace', marginBottom: 3 }}>悪魔より</div>
          <div style={{ fontSize: 12, color: '#333333', fontFamily: 'Share Tech Mono, monospace', lineHeight: 1.6 }}>7日後、結果を見に来る。<br />逃げるなよ。</div>
        </div>
      </div>

      {/* テーマ選択 */}
      <div style={{ background: '#ffffff', borderRadius: 0, padding: 20, marginBottom: 14, animation: 'fadeUp 0.6s ease', border: '1px solid #cccccc' }}>
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 13, color: '#cc0000', marginBottom: 14 }}>
          カテゴリ <span style={{ fontSize: 11, fontFamily: 'Nunito, sans-serif', color: '#94a3b8', fontWeight: 600 }}>（任意）</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {THEMES.map(t => (
            <button key={t.label} className="theme-btn" onClick={() => setSelectedTheme(selectedTheme === t.label ? null : t.label)} style={{ padding: '14px 6px', borderRadius: 14, border: `1.5px solid ${selectedTheme === t.label ? t.border : '#2d3f5a'}`, background: selectedTheme === t.label ? t.bg : 'rgba(255,255,255,0.02)', cursor: 'pointer', transition: 'all 0.15s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, boxShadow: selectedTheme === t.label ? `0 4px 14px ${t.bg}` : 'none' }}>
              <span style={{ fontSize: 22 }}>{t.icon}</span>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontSize: 12, fontWeight: 700, color: selectedTheme === t.label ? t.color : '#94a3b8' }}>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 目標入力 */}
      <div style={{ background: '#ffffff', borderRadius: 0, padding: 20, marginBottom: 20, animation: 'fadeUp 0.65s ease', border: '1px solid #cccccc' }}>
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 13, color: '#cc0000', marginBottom: 4 }}>
          7日間の目標 <span style={{ fontSize: 11, fontFamily: 'Nunito, sans-serif', color: '#f87171', fontWeight: 700 }}>必須</span>
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700, marginBottom: 12 }}>
          例：毎朝ランニング30分、英単語を10個覚える
        </div>
        <input
          value={goal}
          onChange={e => setGoal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleStart()}
          placeholder="具体的な目標を入力"
          maxLength={40}
          style={{ width: '100%', padding: '14px 16px', border: `1.5px solid ${canStart ? (selectedThemeData?.border ?? '#34d399') : '#2d3f5a'}`, borderRadius: 12, fontSize: 15, fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#111111', background: '#fafafa', transition: 'all 0.15s', boxSizing: 'border-box' as const, outline: 'none' }}
        />
        <div style={{ textAlign: 'right', fontSize: 11, color: '#94a3b8', fontWeight: 700, marginTop: 6 }}>{goal.length}/40</div>
      </div>

      <button onClick={handleStart} disabled={!canStart || loading} className="start-btn" style={{ width: '100%', padding: '17px', borderRadius: 0, border: 'none', background: (!canStart || loading) ? '#eeeeee' : '#cc0000', color: (!canStart || loading) ? '#aaaaaa' : '#ffffff', fontFamily: 'Share Tech Mono, monospace', fontSize: 15, fontWeight: 700, cursor: (!canStart || loading) ? 'not-allowed' : 'pointer', boxShadow: 'none', transition: 'all 0.15s', animation: 'fadeUp 0.7s ease' }}>
        {loading ? 'loading...' : selectedThemeData ? `${selectedThemeData.icon} 始める` : '始める'}
      </button>
    </div>
  );
}

export default function NewChallengePage() {
  return <Suspense><NewChallengeForm /></Suspense>;
}
