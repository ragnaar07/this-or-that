import { GameHeader } from '../components/GameHeader';
import { Countdown } from '../components/Countdown';
import { SplitAnswerLayout } from '../components/SplitAnswerLayout';

export function SplitAnswerMock() {
  return (
    <>
      <GameHeader
        matches={7}
        total={12}
        hostName="Aarya"
        guestName="Kabir"
        onLeave={() => undefined}
        showScore={false}
      />
      <main className="game-screen game-screen--split">
        <SplitAnswerLayout
          optionA="Masala chai in the rain"
          optionB="Late-night dhaba run"
          roundLabel="1/20"
          category="INDIAN EVERYDAY LIFE"
          scoreLabel="7/12"
          roundBadgeLabel="Quick"
          selectedChoice={null}
          disabled={false}
          onSelect={() => undefined}
          countdown={
            <Countdown
              deadline={Date.now() + 8000}
              hasAnswered={false}
              timeLimit={10}
              format="QUICK"
              variant="bar"
            />
          }
        />
      </main>
    </>
  );
}
