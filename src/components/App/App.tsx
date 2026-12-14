import { useState } from 'react';
import { CafeInfo } from '@/components/CafeInfo/CafeInfo';
import { Notification } from '@/components/Notification/Notification';
import { VoteOptions } from '@/components/VoteOptions/VoteOptions';
import { VoteStats } from '@/components/VoteStats/VoteStats';
import type { Votes, VoteType } from '@/types/votes';
import styles from './App.module.css';

const initialVotes: Votes = {
  good: 0,
  neutral: 0,
  bad: 0,
};

export function App() {
  const [votes, setVotes] = useState<Votes>(initialVotes);

  const addVote = (type: VoteType) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [type]: prevVotes[type] + 1,
    }));
  };

  const resetVotes = () => {
    setVotes(initialVotes);
  };

  const totalVotes = votes.good + votes.neutral + votes.bad;
  const positiveRate = totalVotes ? Math.round((votes.good / totalVotes) * 100) : 0;

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions onVote={addVote} onReset={resetVotes} canReset={totalVotes > 0} />
      {totalVotes > 0 ? (
        <VoteStats votes={votes} totalVotes={totalVotes} positiveRate={positiveRate} />
      ) : (
        <Notification />
      )}
    </div>
  );
}
