using UnityEngine;

namespace NEXORA.Core
{
    public enum MatchPhase { Waiting, InProgress, Finished }

    public class MatchManager : MonoBehaviour
    {
        [SerializeField] int minimumPlayers = 2;
        public MatchPhase Phase { get; private set; } = MatchPhase.Waiting;
        public int AlivePlayers { get; private set; }

        public void BeginMatch(int connectedPlayers)
        {
            if (Phase != MatchPhase.Waiting || connectedPlayers < minimumPlayers) return;
            AlivePlayers = connectedPlayers;
            Phase = MatchPhase.InProgress;
        }

        public void NotifyPlayerEliminated()
        {
            if (Phase != MatchPhase.InProgress) return;
            AlivePlayers = Mathf.Max(0, AlivePlayers - 1);
            if (AlivePlayers <= 1) Phase = MatchPhase.Finished;
        }
    }
}
